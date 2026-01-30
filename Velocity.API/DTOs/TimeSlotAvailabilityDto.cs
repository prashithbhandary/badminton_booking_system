namespace Velocity.API.DTOs
{
    /// <summary>
    /// DTO for time slot availability in bulk checks
    /// </summary>
    public class TimeSlotAvailabilityDto
    {
        public string StartTime { get; set; } = string.Empty;
        public string EndTime { get; set; } = string.Empty;
        public bool IsAvailable { get; set; }
        public int AvailableCount { get; set; }
        public string DisplayTime { get; set; } = string.Empty;
    }
}
