using Microsoft.EntityFrameworkCore;
using Velocity.API.Data;
using Velocity.API.Models;

namespace Velocity.API.BackgroundServices
{
    /// <summary>
    /// Background service that runs every 5 minutes to update booking statuses
    /// Changes CONFIRMED bookings to COMPLETED after their end time has passed
    /// </summary>
    public class BookingStatusUpdateService : BackgroundService
    {
        private readonly IServiceScopeFactory _serviceScopeFactory;
        private readonly ILogger<BookingStatusUpdateService> _logger;
        private readonly TimeSpan _interval = TimeSpan.FromMinutes(5); // Run every 5 minutes

        public BookingStatusUpdateService(
            IServiceScopeFactory serviceScopeFactory,
            ILogger<BookingStatusUpdateService> logger)
        {
            _serviceScopeFactory = serviceScopeFactory;
            _logger = logger;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            _logger.LogInformation("BookingStatusUpdateService started at {Time}", DateTime.Now);

            // Initial delay to avoid running immediately on startup
            await Task.Delay(TimeSpan.FromMinutes(1), stoppingToken);

            while (!stoppingToken.IsCancellationRequested)
            {
                try
                {
                    await DoStatusUpdateWorkAsync(stoppingToken);
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "Error occurred during booking status update at {Time}", DateTime.Now);
                }

                await Task.Delay(_interval, stoppingToken);
            }

            _logger.LogInformation("BookingStatusUpdateService stopped at {Time}", DateTime.Now);
        }

        private async Task DoStatusUpdateWorkAsync(CancellationToken stoppingToken)
        {
            using var scope = _serviceScopeFactory.CreateScope();
            var context = scope.ServiceProvider.GetRequiredService<VelocityDbContext>();

            // Get current date and time
            var now = DateTime.Now;
            var today = now.Date;
            var currentTime = now.TimeOfDay;

            // Find confirmed bookings that have ended (date < today OR (date = today AND endTime < currentTime))
            var completedBookings = await context.Bookings
                .Where(b => b.BookingStatus == BookingStatus.CONFIRMED
                    && (b.BookingDate < today
                        || (b.BookingDate == today && b.EndTime < currentTime)))
                .ToListAsync(stoppingToken);

            if (completedBookings.Any())
            {
                // Update status to COMPLETED
                foreach (var booking in completedBookings)
                {
                    booking.BookingStatus = BookingStatus.COMPLETED;
                }

                await context.SaveChangesAsync(stoppingToken);

                _logger.LogInformation(
                    "Updated {Count} booking(s) to COMPLETED status at {Time}",
                    completedBookings.Count,
                    DateTime.Now);

                // Log details
                foreach (var booking in completedBookings)
                {
                    _logger.LogDebug(
                        "Booking completed: BookingId={BookingId}, Court={CourtId}, Date={Date}, EndTime={EndTime}",
                        booking.BookingId,
                        booking.CourtId,
                        booking.BookingDate,
                        booking.EndTime);
                }
            }
            else
            {
                _logger.LogDebug("No bookings to mark as completed at {Time}", DateTime.Now);
            }
        }

        public override Task StopAsync(CancellationToken cancellationToken)
        {
            _logger.LogInformation("BookingStatusUpdateService is stopping");
            return base.StopAsync(cancellationToken);
        }
    }
}
