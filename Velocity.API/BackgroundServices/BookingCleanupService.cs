using Microsoft.EntityFrameworkCore;
using Velocity.API.Data;
using Velocity.API.Models;

namespace Velocity.API.BackgroundServices
{
    /// <summary>
    /// Background service that runs every minute to clean up expired booking locks
    /// Removes TEMP_LOCKED bookings where LockExpiryTime has passed
    /// </summary>
    public class BookingCleanupService : BackgroundService
    {
        private readonly IServiceScopeFactory _serviceScopeFactory;
        private readonly ILogger<BookingCleanupService> _logger;
        private readonly TimeSpan _interval = TimeSpan.FromMinutes(1); // Run every 1 minute

        public BookingCleanupService(
            IServiceScopeFactory serviceScopeFactory, // Use factory to create scopes
            ILogger<BookingCleanupService> logger)
        {
            _serviceScopeFactory = serviceScopeFactory;
            _logger = logger;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            _logger.LogInformation("BookingCleanupService started at {Time}", DateTime.Now);

            // Keep running until application shutdown
            while (!stoppingToken.IsCancellationRequested)
            {
                try
                {
                    await DoCleanupWorkAsync(stoppingToken);
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "Error occurred during booking cleanup at {Time}", DateTime.Now);
                }

                // Wait 1 minute before next cleanup
                await Task.Delay(_interval, stoppingToken);
            }

            _logger.LogInformation("BookingCleanupService stopped at {Time}", DateTime.Now);
        }

        private async Task DoCleanupWorkAsync(CancellationToken stoppingToken)
        {
            // Create a new scope to resolve scoped services (DbContext)
            using var scope = _serviceScopeFactory.CreateScope();
            var context = scope.ServiceProvider.GetRequiredService<VelocityDbContext>();

            // Find expired temporary locks
            var expiredBookings = await context.Bookings
                .Where(b => b.BookingStatus == BookingStatus.TEMP_LOCKED
                    && b.LockExpiryTime < DateTime.Now)
                .ToListAsync(stoppingToken);

            if (expiredBookings.Any())
            {
                // Delete expired bookings
                context.Bookings.RemoveRange(expiredBookings);
                await context.SaveChangesAsync(stoppingToken);

                _logger.LogInformation(
                    "Cleaned up {Count} expired booking lock(s) at {Time}",
                    expiredBookings.Count,
                    DateTime.Now);

                // Log details for each expired booking
                foreach (var booking in expiredBookings)
                {
                    _logger.LogDebug(
                        "Removed expired lock: BookingId={BookingId}, Court={CourtId}, Phone={Phone}, ExpiredAt={ExpiryTime}",
                        booking.BookingId,
                        booking.CourtId,
                        booking.CustomerPhone,
                        booking.LockExpiryTime);
                }
            }
            else
            {
                _logger.LogDebug("No expired booking locks found at {Time}", DateTime.Now);
            }
        }

        public override Task StopAsync(CancellationToken cancellationToken)
        {
            _logger.LogInformation("BookingCleanupService is stopping");
            return base.StopAsync(cancellationToken);
        }
    }
}
