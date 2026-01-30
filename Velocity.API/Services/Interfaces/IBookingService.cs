using Velocity.API.DTOs;

namespace Velocity.API.Services.Interfaces
{
    public interface IBookingService
    {
        Task<AvailabilityResponse> CheckAvailabilityAsync(DateTime date, TimeSpan startTime, TimeSpan endTime);
        Task<BookingResponse> LockBookingAsync(CreateBookingRequest request);
        Task<BookingConfirmationResponse> ConfirmBookingAsync(int bookingId);
        Task<bool> CancelBookingAsync(int bookingId);
    }
}
