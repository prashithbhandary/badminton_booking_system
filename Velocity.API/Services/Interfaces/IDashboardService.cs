using Velocity.API.DTOs.Dashboard;

namespace Velocity.API.Services.Interfaces
{
    public interface IDashboardService
    {
        Task<DashboardStatsDto> GetDashboardStatsAsync();
    }
}

