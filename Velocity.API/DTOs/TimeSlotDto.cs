namespace Velocity.API.DTOs
{
    /// <summary>
    /// DTO representing a time slot with availability status
    /// </summary>
    public class TimeSlotDto
    {
        public TimeSpan StartTime { get; set; }

        public TimeSpan EndTime { get; set; }

        public bool IsAvailable { get; set; }

        public int AvailableCourts { get; set; }

        // Formatted properties
        public string FormattedStartTime => StartTime.ToString(@"hh\:mm tt");

        public string FormattedEndTime => EndTime.ToString(@"hh\:mm tt");

        public string DisplayText => $"{FormattedStartTime} - {FormattedEndTime}";

        public string Status => IsAvailable ? $"{AvailableCourts} courts available" : "Fully booked";
    }
}
