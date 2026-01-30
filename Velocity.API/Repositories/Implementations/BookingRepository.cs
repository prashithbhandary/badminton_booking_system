using Microsoft.EntityFrameworkCore;
using Velocity.API.Data;
using Velocity.API.Models;
using Velocity.API.Repositories.Interfaces;

namespace Velocity.API.Repositories.Implementations
{
    public class BookingRepository : IBookingRepository
    {
        private readonly VelocityDbContext _context;

        public BookingRepository(VelocityDbContext context)
        {
            _context = context;
        }

        public async Task<Booking?> GetByIdAsync(int bookingId)
        {
            return await _context.Bookings
                .Include(b => b.Court)
                .Include(b => b.Customer)
                .FirstOrDefaultAsync(b => b.BookingId == bookingId);
        }

        public async Task<List<Booking>> GetAllAsync()
        {
            return await _context.Bookings
                .Include(b => b.Court)
                .OrderByDescending(b => b.CreatedAt)
                .ToListAsync();
        }

        public async Task<List<Booking>> GetByDateAsync(DateTime date)
        {
            return await _context.Bookings
                .Include(b => b.Court)
                .Where(b => b.BookingDate.Date == date.Date)
                .OrderBy(b => b.StartTime)
                .ToListAsync();
        }

        public async Task<List<Booking>> GetByCustomerPhoneAsync(string phone)
        {
            return await _context.Bookings
                .Include(b => b.Court)
                .Where(b => b.CustomerPhone == phone)
                .OrderByDescending(b => b.BookingDate)
                .ToListAsync();
        }

        public async Task<bool> IsSlotAvailableAsync(int courtId, DateTime date, TimeSpan startTime, TimeSpan endTime)
        {
            var exists = await _context.Bookings
                .AnyAsync(b => b.CourtId == courtId
                    && b.BookingDate.Date == date.Date
                    && b.StartTime < endTime
                    && b.EndTime > startTime
                    && (b.BookingStatus == BookingStatus.CONFIRMED ||
                        (b.BookingStatus == BookingStatus.TEMP_LOCKED
                         && b.LockExpiryTime > DateTime.Now)));

            return !exists; // Return true if slot is available (no existing booking)
        }

        public async Task<List<int>> GetBookedCourtIdsAsync(DateTime date, TimeSpan startTime, TimeSpan endTime)
        {
            return await _context.Bookings
                .Where(b => b.BookingDate.Date == date.Date
                    && b.StartTime < endTime
                    && b.EndTime > startTime
                    && (b.BookingStatus == BookingStatus.CONFIRMED ||
                        (b.BookingStatus == BookingStatus.TEMP_LOCKED
                         && b.LockExpiryTime > DateTime.Now)))
                .Select(b => b.CourtId)
                .Distinct()
                .ToListAsync();
        }

        public async Task<Booking> CreateAsync(Booking booking)
        {
            _context.Bookings.Add(booking);
            await _context.SaveChangesAsync();
            return booking;
        }

        public async Task UpdateAsync(Booking booking)
        {
            _context.Bookings.Update(booking);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int bookingId)
        {
            var booking = await _context.Bookings.FindAsync(bookingId);
            if (booking != null)
            {
                _context.Bookings.Remove(booking);
                await _context.SaveChangesAsync();
            }
        }

        public async Task<int> GetDailyBookingCountAsync(string phone, DateTime date)
        {
            return await _context.Bookings
                .CountAsync(b => b.CustomerPhone == phone
                    && b.BookingDate.Date == date.Date
                    && b.BookingStatus == BookingStatus.CONFIRMED);
        }

        public async Task<bool> HasOverlappingBookingAsync(string phone, DateTime date, TimeSpan startTime, TimeSpan endTime)
        {
            return await _context.Bookings
                .AnyAsync(b => b.CustomerPhone == phone
                    && b.BookingDate.Date == date.Date
                    && b.StartTime < endTime
                    && b.EndTime > startTime
                    && b.BookingStatus == BookingStatus.CONFIRMED);
        }

        public async Task<List<Booking>> GetExpiredLocksAsync()
        {
            return await _context.Bookings
                .Where(b => b.BookingStatus == BookingStatus.TEMP_LOCKED
                    && b.LockExpiryTime < DateTime.Now)
                .ToListAsync();
        }

        public async Task DeleteExpiredLocksAsync()
        {
            var expiredLocks = await GetExpiredLocksAsync();
            if (expiredLocks.Any())
            {
                _context.Bookings.RemoveRange(expiredLocks);
                await _context.SaveChangesAsync();
            }
        }
    }
}
