namespace Velocity.API.DTOs
{
    /// <summary>
    /// DTO for displaying daily schedule with all time slots
    /// </summary>
    public class DailyScheduleDto
    {
        public DateTime Date { get; set; }

        public List<TimeSlotDto> TimeSlots { get; set; } = new List<TimeSlotDto>();

        public int TotalCourts { get; set; }

        public string FormattedDate => Date.ToString("dddd, dd MMMM yyyy");
    }
}
