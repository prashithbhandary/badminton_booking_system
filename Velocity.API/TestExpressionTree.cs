using Microsoft.EntityFrameworkCore;
using Velocity.API.Data;
using Velocity.API.DTOs;
using Velocity.API.Models;

namespace Velocity.API
{
    public class TestCourtQuery
    {
        private readonly VelocityDbContext _context;

        public TestCourtQuery(VelocityDbContext context)
        {
            _context = context;
        }

        // Test method that works with YOUR Court model
        public async Task TestCourtQueryAsync()
        {
            try
            {
                // Query active courts (using IsActive property from YOUR model)
                var courts = await _context.Courts
                    .Where(c => c.IsActive)  // Changed from IsAvailable to IsActive
                    .Select(c => new
                    {
                        c.CourtId,
                        c.CourtName,
                        c.PricePerHour,
                        c.IsActive
                    })
                    .ToListAsync();

                // Map to CourtAvailabilityDto (which we already created)
                var courtDtos = courts.Select(c => new CourtAvailabilityDto
                {
                    CourtId = c.CourtId,
                    CourtName = c.CourtName,
                    PricePerHour = c.PricePerHour
                }).ToList();

                Console.WriteLine($"Successfully retrieved {courtDtos.Count} courts");

                foreach (var court in courtDtos)
                {
                    Console.WriteLine($"- {court.CourtName}: {court.FormattedPrice}");
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error: {ex.Message}");
            }
        }

        // Test availability check for a specific date/time
        public async Task TestAvailabilityCheckAsync()
        {
            try
            {
                var testDate = DateTime.Today.AddDays(1);
                var startTime = new TimeSpan(10, 0, 0); // 10:00 AM
                var endTime = new TimeSpan(11, 0, 0);   // 11:00 AM

                // Get all active courts
                var allCourts = await _context.Courts
                    .Where(c => c.IsActive)
                    .ToListAsync();

                // Get booked court IDs for this time slot
                var bookedCourtIds = await _context.Bookings
                    .Where(b => b.BookingDate.Date == testDate.Date
                        && b.StartTime < endTime
                        && b.EndTime > startTime
                        && (b.BookingStatus == BookingStatus.CONFIRMED ||
                            (b.BookingStatus == BookingStatus.TEMP_LOCKED
                             && b.LockExpiryTime > DateTime.Now)))
                    .Select(b => b.CourtId)
                    .ToListAsync();

                // Find available courts
                var availableCourts = allCourts
                    .Where(c => !bookedCourtIds.Contains(c.CourtId))
                    .ToList();

                Console.WriteLine($"Date: {testDate:yyyy-MM-dd}");
                Console.WriteLine($"Time: {startTime:hh\\:mm} - {endTime:hh\\:mm}");
                Console.WriteLine($"Total Courts: {allCourts.Count}");
                Console.WriteLine($"Available Courts: {availableCourts.Count}");
                Console.WriteLine($"Booked Courts: {bookedCourtIds.Count}");

                if (availableCourts.Any())
                {
                    Console.WriteLine("\nAvailable:");
                    foreach (var court in availableCourts)
                    {
                        Console.WriteLine($"  - {court.CourtName}");
                    }
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error: {ex.Message}");
            }
        }

        // Test auto court assignment logic
        public async Task TestAutoCourtAssignmentAsync()
        {
            try
            {
                var testDate = DateTime.Today.AddDays(1);
                var startTime = new TimeSpan(14, 0, 0); // 2:00 PM
                var endTime = new TimeSpan(15, 0, 0);   // 3:00 PM

                // Get all active court IDs in ascending order
                var allCourtIds = await _context.Courts
                    .Where(c => c.IsActive)
                    .OrderBy(c => c.CourtId)
                    .Select(c => c.CourtId)
                    .ToListAsync();

                // Get booked court IDs
                var bookedCourtIds = await _context.Bookings
                    .Where(b => b.BookingDate.Date == testDate.Date
                        && b.StartTime < endTime
                        && b.EndTime > startTime
                        && (b.BookingStatus == BookingStatus.CONFIRMED ||
                            (b.BookingStatus == BookingStatus.TEMP_LOCKED
                             && b.LockExpiryTime > DateTime.Now)))
                    .Select(b => b.CourtId)
                    .ToListAsync();

                // Find first available court
                var firstAvailable = allCourtIds.FirstOrDefault(id => !bookedCourtIds.Contains(id));

                Console.WriteLine($"\nAuto Court Assignment Test:");
                Console.WriteLine($"All Court IDs: [{string.Join(", ", allCourtIds)}]");
                Console.WriteLine($"Booked Court IDs: [{string.Join(", ", bookedCourtIds)}]");

                if (firstAvailable > 0)
                {
                    var assignedCourt = await _context.Courts.FindAsync(firstAvailable);
                    Console.WriteLine($"? Assigned Court: {assignedCourt?.CourtName} (ID: {firstAvailable})");
                }
                else
                {
                    Console.WriteLine($"? No courts available");
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error: {ex.Message}");
            }
        }

        // Test booking creation
        public async Task TestBookingCreationAsync()
        {
            try
            {
                var testBooking = new Booking
                {
                    CourtId = 1,
                    BookingDate = DateTime.Today.AddDays(1),
                    StartTime = new TimeSpan(10, 0, 0),
                    EndTime = new TimeSpan(11, 0, 0),
                    CustomerPhone = "9876543210",
                    CustomerEmail = "test@example.com",
                    CustomerName = "Test User",
                    TotalPrice = 300.00m,
                    BookingStatus = BookingStatus.TEMP_LOCKED,
                    LockStartTime = DateTime.Now,
                    LockExpiryTime = DateTime.Now.AddMinutes(5),
                    PaymentStatus = PaymentStatus.PENDING,
                    CreatedAt = DateTime.Now,
                    Version = 0
                };

                _context.Bookings.Add(testBooking);
                await _context.SaveChangesAsync();

                Console.WriteLine($"? Test booking created successfully!");
                Console.WriteLine($"   Booking ID: {testBooking.BookingId}");
                Console.WriteLine($"   Court ID: {testBooking.CourtId}");
                Console.WriteLine($"   Date: {testBooking.BookingDate:yyyy-MM-dd}");
                Console.WriteLine($"   Time: {testBooking.StartTime:hh\\:mm} - {testBooking.EndTime:hh\\:mm}");
            }
            catch (Exception ex)
            {
                Console.WriteLine($"? Error creating booking: {ex.Message}");
            }
        }

        // Test cleanup of expired locks
        public async Task TestExpiredLockCleanupAsync()
        {
            try
            {
                var expiredBookings = await _context.Bookings
                    .Where(b => b.BookingStatus == BookingStatus.TEMP_LOCKED
                        && b.LockExpiryTime < DateTime.Now)
                    .ToListAsync();

                Console.WriteLine($"\nExpired Lock Cleanup Test:");
                Console.WriteLine($"Found {expiredBookings.Count} expired locks");

                if (expiredBookings.Any())
                {
                    _context.Bookings.RemoveRange(expiredBookings);
                    await _context.SaveChangesAsync();
                    Console.WriteLine($"? Cleaned up {expiredBookings.Count} expired locks");
                }
                else
                {
                    Console.WriteLine($"? No expired locks to clean");
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine($"? Error: {ex.Message}");
            }
        }
    }
}
