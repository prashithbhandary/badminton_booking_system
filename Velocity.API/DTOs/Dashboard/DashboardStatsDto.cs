namespace Velocity.API.DTOs.Dashboard
{
    public class DashboardStatsDto
    {
        public int TodayBookings { get; set; }
        public decimal TodayRevenue { get; set; }
        public int TotalActiveCourts { get; set; }
        public int PendingBookings { get; set; }
        public int WeekBookings { get; set; }
        public decimal WeekRevenue { get; set; }
        public int MonthBookings { get; set; }
        public decimal MonthRevenue { get; set; }
        public List<CourtUtilizationDto> CourtUtilization { get; set; } = new();
        public List<RecentBookingDto> RecentBookings { get; set; } = new();
        public List<UpcomingBookingDto> UpcomingBookings { get; set; } = new();
        public List<DailyRevenueDto> WeeklyRevenue { get; set; } = new();
    }

    public class CourtUtilizationDto
    {
        public int CourtId { get; set; }
        public string CourtName { get; set; } = string.Empty;
        public int TotalBookings { get; set; }
        public decimal UtilizationRate { get; set; }
    }

    public class RecentBookingDto
    {
        public int BookingId { get; set; }
        public string CustomerName { get; set; } = string.Empty;
        public string CustomerPhone { get; set; } = string.Empty;
        public string CourtName { get; set; } = string.Empty;
        public DateTime BookingDate { get; set; }
        public TimeSpan StartTime { get; set; }
        public TimeSpan EndTime { get; set; }
        public decimal TotalPrice { get; set; }
        public string BookingStatus { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
    }

    public class UpcomingBookingDto
    {
        public int BookingId { get; set; }
        public string CustomerName { get; set; } = string.Empty;
        public string CustomerPhone { get; set; } = string.Empty;
        public string CourtName { get; set; } = string.Empty;
        public DateTime BookingDate { get; set; }
        public TimeSpan StartTime { get; set; }
        public TimeSpan EndTime { get; set; }
    }

    public class DailyRevenueDto
    {
        public DateTime Date { get; set; }
        public decimal Revenue { get; set; }
        public int BookingCount { get; set; }
    }
}

