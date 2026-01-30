using Microsoft.EntityFrameworkCore;
using Velocity.API.Data;
using Velocity.API.DTOs.Dashboard;
using Velocity.API.Models;
using Velocity.API.Services.Interfaces;

namespace Velocity.API.Services.Implementations
{
    public class DashboardService : IDashboardService
    {
        private readonly VelocityDbContext _context;

        public DashboardService(VelocityDbContext context)
        {
            _context = context;
        }

        public async Task<DashboardStatsDto> GetDashboardStatsAsync()
        {
            var today = DateTime.Today;
            var weekStart = today.AddDays(-(int)today.DayOfWeek);
            var monthStart = new DateTime(today.Year, today.Month, 1);

            // Today's stats
            var todayBookings = await _context.Bookings
                .Where(b => b.BookingDate == today && b.BookingStatus == BookingStatus.CONFIRMED)
                .ToListAsync();

            var todayStats = new
            {
                Count = todayBookings.Count,
                Revenue = todayBookings.Sum(b => b.TotalPrice)
            };

            // Week stats
            var weekBookings = await _context.Bookings
                .Where(b => b.BookingDate >= weekStart && b.BookingDate <= today && b.BookingStatus == BookingStatus.CONFIRMED)
                .ToListAsync();

            var weekStats = new
            {
                Count = weekBookings.Count,
                Revenue = weekBookings.Sum(b => b.TotalPrice)
            };

            // Month stats
            var monthBookings = await _context.Bookings
                .Where(b => b.BookingDate >= monthStart && b.BookingDate <= today && b.BookingStatus == BookingStatus.CONFIRMED)
                .ToListAsync();

            var monthStats = new
            {
                Count = monthBookings.Count,
                Revenue = monthBookings.Sum(b => b.TotalPrice)
            };

            // Pending bookings
            var pendingCount = await _context.Bookings
                .CountAsync(b => b.BookingStatus == BookingStatus.TEMP_LOCKED);

            // Active courts
            var activeCourts = await _context.Courts
                .CountAsync(c => c.IsActive);

            // Court utilization (last 7 days)
            var utilizationData = await _context.Bookings
                .Where(b => b.BookingDate >= today.AddDays(-7) && b.BookingStatus == BookingStatus.CONFIRMED)
                .GroupBy(b => new { b.CourtId, b.Court.CourtName })
                .Select(g => new CourtUtilizationDto
                {
                    CourtId = g.Key.CourtId,
                    CourtName = g.Key.CourtName,
                    TotalBookings = g.Count(),
                    UtilizationRate = (decimal)g.Count() / 7 * 100 // Simplified calculation
                })
                .OrderByDescending(c => c.TotalBookings)
                .ToListAsync();

            // Recent bookings (last 10)
            var recentBookings = await _context.Bookings
                .Include(b => b.Court)
                .Include(b => b.Customer)
                .OrderByDescending(b => b.CreatedAt)
                .Take(10)
                .Select(b => new RecentBookingDto
                {
                    BookingId = b.BookingId,
                    CustomerName = b.Customer != null ? b.Customer.Name : "Guest",
                    CustomerPhone = b.CustomerPhone,
                    CourtName = b.Court.CourtName,
                    BookingDate = b.BookingDate,
                    StartTime = b.StartTime,
                    EndTime = b.EndTime,
                    TotalPrice = b.TotalPrice,
                    BookingStatus = b.BookingStatus.ToString(),
                    CreatedAt = b.CreatedAt
                })
                .ToListAsync();

            // Upcoming bookings today
            var now = DateTime.Now.TimeOfDay;
            var upcomingBookings = await _context.Bookings
                .Include(b => b.Court)
                .Include(b => b.Customer)
                .Where(b => b.BookingDate == today && b.StartTime > now && b.BookingStatus == BookingStatus.CONFIRMED)
                .OrderBy(b => b.StartTime)
                .Take(10)
                .Select(b => new UpcomingBookingDto
                {
                    BookingId = b.BookingId,
                    CustomerName = b.Customer != null ? b.Customer.Name : "Guest",
                    CustomerPhone = b.CustomerPhone,
                    CourtName = b.Court.CourtName,
                    BookingDate = b.BookingDate,
                    StartTime = b.StartTime,
                    EndTime = b.EndTime
                })
                .ToListAsync();

            // Weekly revenue chart data
            var weeklyRevenue = await _context.Bookings
                .Where(b => b.BookingDate >= today.AddDays(-6) && b.BookingDate <= today && b.BookingStatus == BookingStatus.CONFIRMED)
                .GroupBy(b => b.BookingDate)
                .Select(g => new DailyRevenueDto
                {
                    Date = g.Key,
                    Revenue = g.Sum(b => b.TotalPrice),
                    BookingCount = g.Count()
                })
                .OrderBy(d => d.Date)
                .ToListAsync();

            // Fill in missing days with zero revenue
            var allDays = Enumerable.Range(0, 7)
                .Select(i => today.AddDays(-6 + i))
                .Select(date => weeklyRevenue.FirstOrDefault(wr => wr.Date == date) ?? new DailyRevenueDto
                {
                    Date = date,
                    Revenue = 0,
                    BookingCount = 0
                })
                .ToList();

            return new DashboardStatsDto
            {
                TodayBookings = todayStats.Count,
                TodayRevenue = todayStats.Revenue,
                TotalActiveCourts = activeCourts,
                PendingBookings = pendingCount,
                WeekBookings = weekStats.Count,
                WeekRevenue = weekStats.Revenue,
                MonthBookings = monthStats.Count,
                MonthRevenue = monthStats.Revenue,
                CourtUtilization = utilizationData,
                RecentBookings = recentBookings,
                UpcomingBookings = upcomingBookings,
                WeeklyRevenue = allDays
            };
        }
    }
}

