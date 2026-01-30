using Velocity.API.Models;

namespace Velocity.API.Repositories.Interfaces
{
    public interface IGalleryRepository
    {
        Task<IEnumerable<GalleryImage>> GetAllAsync();
        Task<GalleryImage?> GetByIdAsync(int imageId);
        Task<IEnumerable<GalleryImage>> GetByTypeAsync(string imageType, bool activeOnly = true);
        Task<GalleryImage> CreateAsync(GalleryImage image);
        Task<GalleryImage> UpdateAsync(GalleryImage image);
        Task<bool> DeleteAsync(int imageId);
        Task<bool> UpdateDisplayOrderAsync(int imageId, int newOrder);
        Task<IEnumerable<GalleryImage>> GetActiveImagesAsync();
    }
}
