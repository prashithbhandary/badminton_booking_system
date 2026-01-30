using Microsoft.EntityFrameworkCore;
using Velocity.API.Data;
using Velocity.API.Models;
using Velocity.API.Repositories.Interfaces;

namespace Velocity.API.Repositories.Implementations
{
    public class CourtRepository : ICourtRepository
    {
        private readonly VelocityDbContext _context;

        public CourtRepository(VelocityDbContext context)
        {
            _context = context;
        }

        public async Task<Court?> GetByIdAsync(int courtId)
        {
            return await _context.Courts
                .FirstOrDefaultAsync(c => c.CourtId == courtId && c.IsActive);
        }

        public async Task<List<Court>> GetAllActiveAsync()
        {
            return await _context.Courts
                .Where(c => c.IsActive)
                .OrderBy(c => c.CourtId)
                .ToListAsync();
        }

        public async Task<List<int>> GetAllActiveCourtIdsAsync()
        {
            return await _context.Courts
                .Where(c => c.IsActive)
                .OrderBy(c => c.CourtId) // Ascending order for auto-assignment
                .Select(c => c.CourtId)
                .ToListAsync();
        }

        public async Task<int> GetTotalActiveCountAsync()
        {
            return await _context.Courts.CountAsync(c => c.IsActive);
        }
    }
}
