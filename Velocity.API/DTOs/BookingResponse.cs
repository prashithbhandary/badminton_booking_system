namespace Velocity.API.DTOs
{
    /// <summary>
    /// Response DTO after locking a booking
    /// Includes auto-assigned court information
    /// </summary>
    public class BookingResponse
    {
        public int BookingId { get; set; }

        public int CourtId { get; set; }

        public string CourtName { get; set; } = string.Empty;

        public DateTime BookingDate { get; set; }

        public TimeSpan StartTime { get; set; }

        public TimeSpan EndTime { get; set; }

        public decimal TotalPrice { get; set; }

        public DateTime? LockExpiryTime { get; set; }

        public string Message { get; set; } = string.Empty;

        // Additional info for frontend
        public int RemainingSeconds
        {
            get
            {
                if (LockExpiryTime.HasValue)
                {
                    var remaining = (LockExpiryTime.Value - DateTime.Now).TotalSeconds;
                    return remaining > 0 ? (int)remaining : 0;
                }
                return 0;
            }
        }
    }
}
