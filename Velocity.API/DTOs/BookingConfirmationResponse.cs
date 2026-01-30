namespace Velocity.API.DTOs
{
    /// <summary>
    /// Response DTO after confirming a booking
    /// </summary>
    public class BookingConfirmationResponse
    {
        public bool Success { get; set; }

        public int BookingId { get; set; }

        public string CourtName { get; set; } = string.Empty;

        public DateTime BookingDate { get; set; }

        public TimeSpan StartTime { get; set; }

        public TimeSpan EndTime { get; set; }

        public decimal TotalPrice { get; set; }

        public string Message { get; set; } = string.Empty;

        // Formatted date/time for display
        public string FormattedDate => BookingDate.ToString("dd MMM yyyy");

        public string FormattedTime => $"{StartTime:hh\\:mm} - {EndTime:hh\\:mm}";
    }
}
