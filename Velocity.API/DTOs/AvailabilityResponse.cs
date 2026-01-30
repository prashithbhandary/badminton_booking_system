namespace Velocity.API.DTOs
{
    /// <summary>
    /// Response DTO for availability check
    /// Shows how many courts are available for a time slot
    /// </summary>
    public class AvailabilityResponse
    {
        public bool IsAvailable { get; set; }

        public int AvailableCount { get; set; }

        public int TotalCourts { get; set; }

        public List<CourtAvailabilityDto> AvailableCourts { get; set; } = new List<CourtAvailabilityDto>();

        public string Message { get; set; } = string.Empty;

        // Calculated property
        public int BookedCount => TotalCourts - AvailableCount;

        // Percentage available
        public double AvailabilityPercentage =>
            TotalCourts > 0 ? (double)AvailableCount / TotalCourts * 100 : 0;
    }
}
