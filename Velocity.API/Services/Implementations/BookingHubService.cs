using Microsoft.AspNetCore.SignalR;
using Velocity.API.Hubs;
using Velocity.API.Services.Interfaces;

namespace Velocity.API.Services.Implementations
{
    public class BookingHubService : IBookingHubService
    {
        private readonly IHubContext<BookingHub> _hubContext;
        private readonly ILogger<BookingHubService> _logger;

        public BookingHubService(
            IHubContext<BookingHub> hubContext,
            ILogger<BookingHubService> logger)
        {
            _hubContext = hubContext;
            _logger = logger;
        }

        public async Task NotifyAvailabilityChanged(string date)
        {
            try
            {
                // Send to all clients watching this specific date
                await _hubContext.Clients.Group($"date_{date}")
                    .SendAsync("AvailabilityChanged", new { date });

                _logger.LogInformation("Notified availability change for date: {Date}", date);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error notifying availability change");
            }
        }

        public async Task NotifyBookingLocked(string date, int courtId, string courtName)
        {
            try
            {
                await _hubContext.Clients.Group($"date_{date}")
                    .SendAsync("BookingLocked", new
                    {
                        date,
                        courtId,
                        courtName,
                        timestamp = DateTime.Now
                    });

                _logger.LogInformation("Notified booking locked: {CourtName} on {Date}",
                    courtName, date);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error notifying booking locked");
            }
        }

        public async Task NotifyBookingConfirmed(string date, int courtId, string courtName)
        {
            try
            {
                await _hubContext.Clients.Group($"date_{date}")
                    .SendAsync("BookingConfirmed", new
                    {
                        date,
                        courtId,
                        courtName,
                        timestamp = DateTime.Now
                    });

                _logger.LogInformation("Notified booking confirmed: {CourtName} on {Date}",
                    courtName, date);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error notifying booking confirmed");
            }
        }

        public async Task NotifyBookingCancelled(string date, int courtId, string courtName)
        {
            try
            {
                await _hubContext.Clients.Group($"date_{date}")
                    .SendAsync("BookingCancelled", new
                    {
                        date,
                        courtId,
                        courtName,
                        timestamp = DateTime.Now
                    });

                _logger.LogInformation("Notified booking cancelled: {CourtName} on {Date}",
                    courtName, date);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error notifying booking cancelled");
            }
        }
    }
}
