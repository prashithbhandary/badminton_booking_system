using Microsoft.EntityFrameworkCore;
using Velocity.API.Data;
using Velocity.API.Models;
using Velocity.API.Repositories.Interfaces;

namespace Velocity.API.Repositories.Implementations
{
    public class GalleryRepository : IGalleryRepository
    {
        private readonly VelocityDbContext _context;

        public GalleryRepository(VelocityDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<GalleryImage>> GetAllAsync()
        {
            return await _context.GalleryImages
                .Include(g => g.Admin)
                .OrderBy(g => g.ImageType)
                .ThenBy(g => g.DisplayOrder)
                .ToListAsync();
        }

        public async Task<GalleryImage?> GetByIdAsync(int imageId)
        {
            return await _context.GalleryImages
                .Include(g => g.Admin)
                .FirstOrDefaultAsync(g => g.ImageId == imageId);
        }

        public async Task<IEnumerable<GalleryImage>> GetByTypeAsync(string imageType, bool activeOnly = true)
        {
            var query = _context.GalleryImages.AsQueryable();

            if (activeOnly)
            {
                query = query.Where(g => g.IsActive);
            }

            return await query
                .Where(g => g.ImageType == imageType)
                .OrderBy(g => g.DisplayOrder)
                .ToListAsync();
        }

        public async Task<GalleryImage> CreateAsync(GalleryImage image)
        {
            image.UploadedAt = DateTime.Now;
            _context.GalleryImages.Add(image);
            await _context.SaveChangesAsync();
            return image;
        }

        public async Task<GalleryImage> UpdateAsync(GalleryImage image)
        {
            _context.GalleryImages.Update(image);
            await _context.SaveChangesAsync();
            return image;
        }

        public async Task<bool> DeleteAsync(int imageId)
        {
            var image = await _context.GalleryImages.FindAsync(imageId);
            if (image == null) return false;

            _context.GalleryImages.Remove(image);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> UpdateDisplayOrderAsync(int imageId, int newOrder)
        {
            var image = await _context.GalleryImages.FindAsync(imageId);
            if (image == null) return false;

            image.DisplayOrder = newOrder;
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<IEnumerable<GalleryImage>> GetActiveImagesAsync()
        {
            return await _context.GalleryImages
                .Where(g => g.IsActive)
                .OrderBy(g => g.ImageType)
                .ThenBy(g => g.DisplayOrder)
                .ToListAsync();
        }
    }
}
