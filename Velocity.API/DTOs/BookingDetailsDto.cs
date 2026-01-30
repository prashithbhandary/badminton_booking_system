namespace Velocity.API.DTOs
{
    /// <summary>
    /// DTO for displaying full booking details
    /// </summary>
    public class BookingDetailsDto
    {
        public int BookingId { get; set; }

        public int CourtId { get; set; }

        public string CourtName { get; set; } = string.Empty;

        public DateTime BookingDate { get; set; }

        public TimeSpan StartTime { get; set; }

        public TimeSpan EndTime { get; set; }

        public string CustomerPhone { get; set; } = string.Empty;

        public string CustomerEmail { get; set; } = string.Empty;

        public string? CustomerName { get; set; }

        public decimal TotalPrice { get; set; }

        public string BookingStatus { get; set; } = string.Empty;

        public string PaymentStatus { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; }

        // Formatted properties for display
        public string FormattedDate => BookingDate.ToString("dddd, dd MMMM yyyy");

        public string FormattedTime => $"{StartTime:hh\\:mm tt} - {EndTime:hh\\:mm tt}";

        public string FormattedPrice => $"₹{TotalPrice:N2}";

        public double DurationInHours => (EndTime - StartTime).TotalHours;
    }
}
