using Microsoft.EntityFrameworkCore;
using Velocity.API.Data;
using Velocity.API.Models;
using Velocity.API.Repositories.Interfaces;

namespace Velocity.API.Repositories.Implementations
{
    public class ContentRepository : IContentRepository
    {
        private readonly VelocityDbContext _context;

        public ContentRepository(VelocityDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Content>> GetAllAsync()
        {
            return await _context.Contents
                .Include(c => c.Admin)
                .OrderBy(c => c.Category)
                .ThenBy(c => c.ContentKey)
                .ToListAsync();
        }

        public async Task<Content?> GetByIdAsync(int contentId)
        {
            return await _context.Contents
                .Include(c => c.Admin)
                .FirstOrDefaultAsync(c => c.ContentId == contentId);
        }

        public async Task<Content?> GetByKeyAsync(string contentKey)
        {
            return await _context.Contents
                .FirstOrDefaultAsync(c => c.ContentKey == contentKey);
        }

        public async Task<IEnumerable<Content>> GetByCategoryAsync(string category)
        {
            return await _context.Contents
                .Where(c => c.Category == category)
                .OrderBy(c => c.ContentKey)
                .ToListAsync();
        }

        public async Task<Content> CreateAsync(Content content)
        {
            content.UpdatedAt = DateTime.Now;
            _context.Contents.Add(content);
            await _context.SaveChangesAsync();
            return content;
        }

        public async Task<Content> UpdateAsync(Content content)
        {
            content.UpdatedAt = DateTime.Now;
            _context.Contents.Update(content);
            await _context.SaveChangesAsync();
            return content;
        }

        public async Task<bool> DeleteAsync(int contentId)
        {
            var content = await _context.Contents.FindAsync(contentId);
            if (content == null) return false;

            _context.Contents.Remove(content);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> ContentKeyExistsAsync(string contentKey, int? excludeId = null)
        {
            if (excludeId.HasValue)
            {
                return await _context.Contents
                    .AnyAsync(c => c.ContentKey == contentKey && c.ContentId != excludeId.Value);
            }

            return await _context.Contents.AnyAsync(c => c.ContentKey == contentKey);
        }
    }
}
