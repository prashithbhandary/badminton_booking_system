namespace Velocity.API.DTOs
{
    /// <summary>
    /// DTO representing an available court
    /// </summary>
    public class CourtAvailabilityDto
    {
        public int CourtId { get; set; }

        public string CourtName { get; set; } = string.Empty;

        public decimal PricePerHour { get; set; }

        // Formatted price for display
        public string FormattedPrice => $"₹{PricePerHour:N2}/hour";
    }
}
