using Velocity.API.Models;

namespace Velocity.API.Repositories.Interfaces
{
    public interface IBookingRepository
    {
        // Read operations
        Task<Booking?> GetByIdAsync(int bookingId);
        Task<List<Booking>> GetAllAsync();
        Task<List<Booking>> GetByDateAsync(DateTime date);
        Task<List<Booking>> GetByCustomerPhoneAsync(string phone);

        // Check availability
        Task<bool> IsSlotAvailableAsync(int courtId, DateTime date, TimeSpan startTime, TimeSpan endTime);
        Task<List<int>> GetBookedCourtIdsAsync(DateTime date, TimeSpan startTime, TimeSpan endTime);

        // Write operations
        Task<Booking> CreateAsync(Booking booking);
        Task UpdateAsync(Booking booking);
        Task DeleteAsync(int bookingId);

        // Specific operations
        Task<int> GetDailyBookingCountAsync(string phone, DateTime date);
        Task<bool> HasOverlappingBookingAsync(string phone, DateTime date, TimeSpan startTime, TimeSpan endTime);
        Task<List<Booking>> GetExpiredLocksAsync();
        Task DeleteExpiredLocksAsync();
    }
}
