using Velocity.API.DTOs;

namespace Velocity.API.Services.Interfaces
{
    public interface IGalleryService
    {
        Task<IEnumerable<GalleryImageDto>> GetAllAsync();
        Task<GalleryImageDto?> GetByIdAsync(int imageId);
        Task<IEnumerable<GalleryImageDto>> GetByTypeAsync(string imageType, bool activeOnly = true);
        Task<GalleryImageDto> UploadImageAsync(IFormFile file, UploadImageRequest request, int adminId);
        Task<List<GalleryImageDto>> UploadMultipleImagesAsync(List<IFormFile> files, UploadImageRequest request, int adminId);
        Task<GalleryImageDto> UpdateAsync(int imageId, UpdateImageRequest request);
        Task<bool> UpdateDisplayOrderAsync(int imageId, int newOrder);
        Task<GalleryImageDto> ToggleStatusAsync(int imageId);
        Task<bool> DeleteAsync(int imageId);
        Task<IEnumerable<string>> GetAvailableImageTypesAsync();
    }
}
