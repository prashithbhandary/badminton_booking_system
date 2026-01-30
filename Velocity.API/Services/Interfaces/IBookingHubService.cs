namespace Velocity.API.Services.Interfaces
{
    public interface IBookingHubService
    {
        Task NotifyAvailabilityChanged(string date);
        Task NotifyBookingLocked(string date, int courtId, string courtName);
        Task NotifyBookingConfirmed(string date, int courtId, string courtName);
        Task NotifyBookingCancelled(string date, int courtId, string courtName);
    }
}
