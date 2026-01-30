using Velocity.API.Models;

namespace Velocity.API.Repositories.Interfaces
{
    public interface ICourtRepository
    {
        Task<Court?> GetByIdAsync(int courtId);
        Task<List<Court>> GetAllActiveAsync();
        Task<List<int>> GetAllActiveCourtIdsAsync();
        Task<int> GetTotalActiveCountAsync();
    }
}
