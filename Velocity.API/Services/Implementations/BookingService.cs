using Microsoft.EntityFrameworkCore;
using System.Data;
using Velocity.API.Data;
using Velocity.API.DTOs;
using Velocity.API.Models;
using Velocity.API.Repositories.Interfaces;
using Velocity.API.Services.Interfaces;

namespace Velocity.API.Services.Implementations
{
    public class BookingService : IBookingService
    {
        private readonly VelocityDbContext _context;
        private readonly IBookingRepository _bookingRepo;
        private readonly ICourtRepository _courtRepo;
        private readonly ICustomerRepository _customerRepo;
        private readonly IBookingHubService _hubService;
        private readonly ILogger<BookingService> _logger;

        public BookingService(
            VelocityDbContext context,
            IBookingRepository bookingRepo,
            ICourtRepository courtRepo,
            ICustomerRepository customerRepo,
            IBookingHubService hubService,
            ILogger<BookingService> logger)
        {
            _context = context;
            _bookingRepo = bookingRepo;
            _courtRepo = courtRepo;
            _customerRepo = customerRepo;
            _hubService = hubService;
            _logger = logger;
        }

        public async Task<AvailabilityResponse> CheckAvailabilityAsync(
            DateTime date,
            TimeSpan startTime,
            TimeSpan endTime)
        {
            // Get all active courts
            var allCourts = await _courtRepo.GetAllActiveAsync();
            var totalCourts = allCourts.Count;

            // Get booked court IDs for the time slot
            var bookedCourtIds = await _bookingRepo.GetBookedCourtIdsAsync(date, startTime, endTime);

            // Find available courts
            var availableCourts = allCourts
                .Where(c => !bookedCourtIds.Contains(c.CourtId))
                .Select(c => new CourtAvailabilityDto
                {
                    CourtId = c.CourtId,
                    CourtName = c.CourtName,
                    PricePerHour = c.PricePerHour
                })
                .ToList();

            var availableCount = availableCourts.Count;

            return new AvailabilityResponse
            {
                IsAvailable = availableCount > 0,
                AvailableCount = availableCount,
                TotalCourts = totalCourts,
                AvailableCourts = availableCourts,
                Message = availableCount > 0
                    ? $"{availableCount} of {totalCourts} courts available"
                    : "All courts are booked for this time slot"
            };
        }

        public async Task<BookingResponse> LockBookingAsync(CreateBookingRequest request)
        {
            // Validate time slot
            ValidateTimeSlot(request.StartTime, request.EndTime);

            // Start transaction with Serializable isolation
            using var transaction = await _context.Database.BeginTransactionAsync(IsolationLevel.Serializable,CancellationToken.None);

            try
            {
                // **AUTO COURT ASSIGNMENT: Find first available court**
                var availableCourtId = await FindFirstAvailableCourtAsync(
                    request.BookingDate,
                    request.StartTime,
                    request.EndTime);

                if (availableCourtId == null)
                {
                    throw new InvalidOperationException(
                        "No courts available for this time slot. Please select a different time.");
                }

                // Validate customer doesn't have overlapping booking
                var hasOverlapping = await _bookingRepo.HasOverlappingBookingAsync(
                    request.CustomerPhone,
                    request.BookingDate,
                    request.StartTime,
                    request.EndTime);

                if (hasOverlapping)
                {
                    throw new InvalidOperationException(
                        "You already have a booking for this time slot");
                }

                // Check daily booking limit (3 per day)
                var dailyCount = await _bookingRepo.GetDailyBookingCountAsync(
                    request.CustomerPhone,
                    request.BookingDate);

                if (dailyCount >= 3)
                {
                    throw new InvalidOperationException(
                        "Maximum 3 bookings per day allowed");
                }

                // Get or create customer
                var customer = await GetOrCreateCustomerAsync(request);

                // Get court details
                var court = await _courtRepo.GetByIdAsync(availableCourtId.Value);
                if (court == null)
                {
                    throw new InvalidOperationException("Court not found");
                }

                // Calculate price
                var hours = (decimal)(request.EndTime - request.StartTime).TotalHours;
                var totalPrice = hours * court.PricePerHour;

                // Create temporary lock booking
                var booking = new Booking
                {
                    CourtId = availableCourtId.Value, // Auto-assigned court
                    BookingDate = request.BookingDate.Date,
                    StartTime = request.StartTime,
                    EndTime = request.EndTime,
                    CustomerPhone = request.CustomerPhone,
                    CustomerEmail = request.CustomerEmail,
                    CustomerName = request.CustomerName,
                    TotalPrice = totalPrice,
                    BookingStatus = BookingStatus.TEMP_LOCKED,
                    LockStartTime = DateTime.Now,
                    LockExpiryTime = DateTime.Now.AddMinutes(5), // 5-minute lock
                    PaymentStatus = PaymentStatus.PENDING,
                    CreatedAt = DateTime.Now,
                    CustomerId = customer.CustomerId,
                    Version = 0
                };

                await _bookingRepo.CreateAsync(booking);
                await transaction.CommitAsync();

                // Notify all clients about the lock
                await _hubService.NotifyBookingLocked(
            request.BookingDate.ToString("yyyy-MM-dd"),
            booking.CourtId,
            court.CourtName
        );

                _logger.LogInformation(
                    "Booking locked: ID={BookingId}, Court={CourtName}, Customer={Phone}",
                    booking.BookingId, court.CourtName, request.CustomerPhone);

                return new BookingResponse
                {
                    BookingId = booking.BookingId,
                    CourtId = booking.CourtId,
                    CourtName = court.CourtName,
                    BookingDate = booking.BookingDate,
                    StartTime = booking.StartTime,
                    EndTime = booking.EndTime,
                    TotalPrice = booking.TotalPrice,
                    LockExpiryTime = booking.LockExpiryTime,
                    Message = $"{court.CourtName} has been reserved for you. Please confirm within 5 minutes."
                };
            }
            catch
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

        public async Task<BookingConfirmationResponse> ConfirmBookingAsync(int bookingId)
        {
            var booking = await _bookingRepo.GetByIdAsync(bookingId);

            if (booking == null)
            {
                throw new InvalidOperationException("Booking not found");
            }

            // Check if lock has expired
            if (booking.BookingStatus == BookingStatus.TEMP_LOCKED
                && booking.LockExpiryTime < DateTime.Now)
            {
                throw new InvalidOperationException(
                    "Booking lock has expired. Please try booking again.");
            }

            if (booking.BookingStatus != BookingStatus.TEMP_LOCKED)
            {
                throw new InvalidOperationException("Booking cannot be confirmed");
            }

            // Update booking status
            booking.BookingStatus = BookingStatus.CONFIRMED;
            booking.PaymentStatus = PaymentStatus.PAID;
            booking.Version++;

            await _bookingRepo.UpdateAsync(booking);

            // Notify all clients about the confirmation
            await _hubService.NotifyBookingConfirmed(
                booking.BookingDate.ToString("yyyy-MM-dd"),
                booking.CourtId,
                booking.Court?.CourtName ?? "Court"
            );

            // Update customer statistics
            if (booking.CustomerId.HasValue)
            {
                await _customerRepo.IncrementBookingCountAsync(booking.CustomerId.Value);
            }

            _logger.LogInformation(
                "Booking confirmed: ID={BookingId}, Court={CourtName}",
                booking.BookingId, booking.Court?.CourtName);

            // TODO: Send confirmation email/SMS

            return new BookingConfirmationResponse
            {
                Success = true,
                BookingId = booking.BookingId,
                CourtName = booking.Court?.CourtName ?? "Court",
                BookingDate = booking.BookingDate,
                StartTime = booking.StartTime,
                EndTime = booking.EndTime,
                TotalPrice = booking.TotalPrice,
                Message = "Booking confirmed successfully!"
            };
        }

        public async Task<bool> CancelBookingAsync(int bookingId)
        {
            var booking = await _bookingRepo.GetByIdAsync(bookingId);

            if (booking == null)
            {
                return false;
            }

            // Only allow cancellation of confirmed or temp locked bookings
            if (booking.BookingStatus != BookingStatus.CONFIRMED
                && booking.BookingStatus != BookingStatus.TEMP_LOCKED)
            {
                return false;
            }

            booking.BookingStatus = BookingStatus.CANCELLED;
            await _bookingRepo.UpdateAsync(booking);

            //Notify all clients about the cancellation
            await _hubService.NotifyBookingCancelled(
                booking.BookingDate.ToString("yyyy-MM-dd"),
                booking.CourtId,
                booking.Court?.CourtName ?? "Court"
            );

            _logger.LogInformation("Booking cancelled: ID={BookingId}", bookingId);

            return true;
        }

        // **CORE LOGIC: Auto Court Assignment**
        private async Task<int?> FindFirstAvailableCourtAsync(
            DateTime bookingDate,
            TimeSpan startTime,
            TimeSpan endTime)
        {
            // Get all active court IDs in ascending order (1, 2, 3, 4, 5)
            var allCourtIds = await _courtRepo.GetAllActiveCourtIdsAsync();

            // Get booked court IDs for the time slot
            var bookedCourtIds = await _bookingRepo.GetBookedCourtIdsAsync(
                bookingDate, startTime, endTime);

            // Find first available court (lowest CourtId not booked)
            var firstAvailable = allCourtIds.FirstOrDefault(id => !bookedCourtIds.Contains(id));

            return firstAvailable == 0 ? null : firstAvailable;
        }

        private async Task<Customer> GetOrCreateCustomerAsync(CreateBookingRequest request)
        {
            var customer = await _customerRepo.GetByPhoneAsync(request.CustomerPhone);

            if (customer == null)
            {
                customer = new Customer
                {
                    Phone = request.CustomerPhone,
                    Email = request.CustomerEmail,
                    Name = request.CustomerName,
                    CreatedAt = DateTime.Now
                };
                await _customerRepo.CreateAsync(customer);
            }

            return customer;
        }

        private void ValidateTimeSlot(TimeSpan startTime, TimeSpan endTime)
        {
            if (startTime >= endTime)
            {
                throw new ArgumentException("Start time must be before end time");
            }

            if (startTime < TimeSpan.FromHours(6) || endTime > TimeSpan.FromHours(23))
            {
                throw new ArgumentException("Booking hours: 6 AM to 11 PM");
            }

            var duration = endTime - startTime;
            if (duration > TimeSpan.FromHours(3))
            {
                throw new ArgumentException("Maximum booking duration is 3 hours");
            }

            if (duration < TimeSpan.FromHours(1))
            {
                throw new ArgumentException("Minimum booking duration is 1 hour");
            }
        }
    }
}
