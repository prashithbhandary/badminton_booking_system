using Microsoft.AspNetCore.SignalR;
using System.Text.RegularExpressions;

namespace Velocity.API.Hubs
{
    /// <summary>
    /// SignalR Hub for real-time booking updates
    /// Broadcasts availability changes to all connected clients
    /// </summary>
    public class BookingHub : Hub
    {
        private readonly ILogger<BookingHub> _logger;

        public BookingHub(ILogger<BookingHub> logger)
        {
            _logger = logger;
        }

        // Called when client connects
        public override async Task OnConnectedAsync()
        {
            _logger.LogInformation("Client connected: {ConnectionId}", Context.ConnectionId);
            await base.OnConnectedAsync();
        }

        // Called when client disconnects
        public override async Task OnDisconnectedAsync(Exception? exception)
        {
            _logger.LogInformation("Client disconnected: {ConnectionId}", Context.ConnectionId);
            await base.OnDisconnectedAsync(exception);
        }

        // Client can call this to join a specific date room
        public async Task JoinDateRoom(string date)
        {
            await Groups.AddToGroupAsync(Context.ConnectionId, $"date_{date}");
            _logger.LogInformation("Client {ConnectionId} joined date room: {Date}",
                Context.ConnectionId, date);
        }

        // Client can call this to leave a date room
        public async Task LeaveDateRoom(string date)
        {
            await Groups.RemoveFromGroupAsync(Context.ConnectionId, $"date_{date}");
            _logger.LogInformation("Client {ConnectionId} left date room: {Date}",
                Context.ConnectionId, date);
        }
    }
}
