using Velocity.API.DTOs;
using Velocity.API.Enums;
using Velocity.API.Models;
using Velocity.API.Repositories.Interfaces;
using Velocity.API.Services.Interfaces;

namespace Velocity.API.Services.Implementations
{
    public class GalleryService : IGalleryService
    {
        private readonly IGalleryRepository _repository;
        private readonly IFileUploadService _fileUploadService;

        public GalleryService(IGalleryRepository repository, IFileUploadService fileUploadService)
        {
            _repository = repository;
            _fileUploadService = fileUploadService;
        }

        public async Task<IEnumerable<GalleryImageDto>> GetAllAsync()
        {
            var images = await _repository.GetAllAsync();
            return images.Select(MapToDto);
        }

        public async Task<GalleryImageDto?> GetByIdAsync(int imageId)
        {
            var image = await _repository.GetByIdAsync(imageId);
            return image == null ? null : MapToDto(image);
        }

        public async Task<IEnumerable<GalleryImageDto>> GetByTypeAsync(string imageType, bool activeOnly = true)
        {
            var images = await _repository.GetByTypeAsync(imageType, activeOnly);
            return images.Select(MapToDto);
        }

        public async Task<GalleryImageDto> UploadImageAsync(IFormFile file, UploadImageRequest request, int adminId)
        {
            try
            {
                // Convert file to byte array for database storage
                var imageData = await _fileUploadService.ConvertToByteArrayAsync(file);
                var contentType = _fileUploadService.GetContentType(file);

                var image = new GalleryImage
                {
                    ImageData = imageData,
                    ContentType = contentType,
                    ImageType = request.ImageType,
                    Title = request.Title,
                    Description = request.Description,
                    AltText = request.AltText ?? request.Description ?? request.Title ?? "",
                    DisplayOrder = request.DisplayOrder,
                    IsActive = request.IsActive,
                    UploadedAt = DateTime.Now,
                    UploadedBy = adminId
                };

                var created = await _repository.CreateAsync(image);
                return MapToDto(created);
            }
            catch (Exception ex)
            {
                throw new InvalidOperationException($"Failed to upload image: {ex.Message}", ex);
            }
        }

        public async Task<List<GalleryImageDto>> UploadMultipleImagesAsync(List<IFormFile> files, UploadImageRequest request, int adminId)
        {
            var uploadedImages = new List<GalleryImageDto>();

            foreach (var file in files)
            {
                try
                {
                    // Convert file to byte array for database storage
                    var imageData = await _fileUploadService.ConvertToByteArrayAsync(file);
                    var contentType = _fileUploadService.GetContentType(file);

                    var galleryImage = new GalleryImage
                    {
                        ImageData = imageData,
                        ContentType = contentType,
                        ImageType = request.ImageType,
                        Title = request.Title,
                        Description = request.Description,
                        AltText = request.AltText ?? request.Description ?? request.Title ?? "",
                        DisplayOrder = request.DisplayOrder,
                        IsActive = request.IsActive,
                        UploadedBy = adminId,
                        UploadedAt = DateTime.Now
                    };

                    var created = await _repository.CreateAsync(galleryImage);
                    uploadedImages.Add(MapToDto(created));
                }
                catch
                {
                    // Skip failed uploads
                    continue;
                }
            }

            return uploadedImages;
        }

        public async Task<GalleryImageDto> UpdateAsync(int imageId, UpdateImageRequest request)
        {
            var image = await _repository.GetByIdAsync(imageId);
            if (image == null)
            {
                throw new KeyNotFoundException($"Image with ID {imageId} not found");
            }

            image.Title = request.Title;
            image.Description = request.Description;
            image.AltText = request.AltText ?? request.Description ?? request.Title ?? image.AltText;
            image.DisplayOrder = request.DisplayOrder;
            image.IsActive = request.IsActive;

            var updated = await _repository.UpdateAsync(image);
            return MapToDto(updated);
        }

        public async Task<bool> UpdateDisplayOrderAsync(int imageId, int newOrder)
        {
            return await _repository.UpdateDisplayOrderAsync(imageId, newOrder);
        }

        public async Task<GalleryImageDto> ToggleStatusAsync(int imageId)
        {
            var image = await _repository.GetByIdAsync(imageId);
            if (image == null)
            {
                throw new KeyNotFoundException($"Image with ID {imageId} not found");
            }

            image.IsActive = !image.IsActive;
            var updated = await _repository.UpdateAsync(image);
            return MapToDto(updated);
        }

        public async Task<bool> DeleteAsync(int imageId)
        {
            var image = await _repository.GetByIdAsync(imageId);
            if (image == null) return false;

            // Images are stored in database now, no file to delete
            // Just delete the database record
            return await _repository.DeleteAsync(imageId);
        }

        public async Task<IEnumerable<string>> GetAvailableImageTypesAsync()
        {
            return await Task.FromResult(Enum.GetNames<ImageType>());
        }

        private GalleryImageDto MapToDto(GalleryImage image)
        {
            // Convert byte array to Base64 string
            var imageBase64 = Convert.ToBase64String(image.ImageData);
            // Create data URL for easy frontend usage
            var imageUrl = $"data:{image.ContentType};base64,{imageBase64}";

            return new GalleryImageDto
            {
                ImageId = image.ImageId,
                ImageBase64 = imageBase64,
                ContentType = image.ContentType,
                ImageType = image.ImageType,
                Title = image.Title,
                Description = image.Description,
                AltText = image.AltText ?? image.Description ?? image.Title ?? "",
                DisplayOrder = image.DisplayOrder,
                IsActive = image.IsActive,
                UploadedBy = image.UploadedBy,
                UploadedByName = image.Admin?.FullName ?? image.Admin?.Username,
                UploadedAt = image.UploadedAt,
                ImageUrl = imageUrl // Data URL for easy frontend display
            };
        }
    }
}
