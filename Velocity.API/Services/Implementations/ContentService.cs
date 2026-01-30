using Velocity.API.DTOs;
using Velocity.API.Enums;
using Velocity.API.Models;
using Velocity.API.Repositories.Interfaces;
using Velocity.API.Services.Interfaces;

namespace Velocity.API.Services.Implementations
{
    public class ContentService : IContentService
    {
        private readonly IContentRepository _repository;

        public ContentService(IContentRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<ContentDto>> GetAllAsync()
        {
            var contents = await _repository.GetAllAsync();
            return contents.Select(MapToDto);
        }

        public async Task<ContentDto?> GetByIdAsync(int contentId)
        {
            var content = await _repository.GetByIdAsync(contentId);
            return content == null ? null : MapToDto(content);
        }

        public async Task<ContentDto?> GetByKeyAsync(string contentKey)
        {
            var content = await _repository.GetByKeyAsync(contentKey);
            return content == null ? null : MapToDto(content);
        }

        public async Task<IEnumerable<ContentDto>> GetByCategoryAsync(string category)
        {
            var contents = await _repository.GetByCategoryAsync(category);
            return contents.Select(MapToDto);
        }

        public async Task<ContentDto> CreateAsync(CreateContentRequest request, int adminId)
        {
            // Check if key already exists
            if (await _repository.ContentKeyExistsAsync(request.ContentKey))
            {
                throw new InvalidOperationException($"Content key '{request.ContentKey}' already exists");
            }

            var content = new Content
            {
                ContentKey = request.ContentKey,
                ContentValue = request.ContentValue,
                Category = request.Category,
                UpdatedBy = adminId,
                UpdatedAt = DateTime.Now
            };

            var created = await _repository.CreateAsync(content);
            return MapToDto(created);
        }

        public async Task<ContentDto> UpdateAsync(int contentId, UpdateContentRequest request, int adminId)
        {
            var content = await _repository.GetByIdAsync(contentId);
            if (content == null)
            {
                throw new KeyNotFoundException($"Content with ID {contentId} not found");
            }

            content.ContentValue = request.ContentValue;
            content.UpdatedBy = adminId;
            content.UpdatedAt = DateTime.Now;

            var updated = await _repository.UpdateAsync(content);
            return MapToDto(updated);
        }

        public async Task<ContentDto> CreateOrUpdateAsync(CreateContentRequest request, int adminId)
        {
            // Check if content key already exists
            var existingContent = await _repository.GetByKeyAsync(request.ContentKey);
            
            if (existingContent != null)
            {
                // Update existing content
                existingContent.ContentValue = request.ContentValue;
                existingContent.Category = request.Category; // Update category in case it changed
                existingContent.UpdatedBy = adminId;
                existingContent.UpdatedAt = DateTime.Now;

                var updated = await _repository.UpdateAsync(existingContent);
                return MapToDto(updated);
            }
            else
            {
                // Create new content
                var content = new Content
                {
                    ContentKey = request.ContentKey,
                    ContentValue = request.ContentValue,
                    Category = request.Category,
                    UpdatedBy = adminId,
                    UpdatedAt = DateTime.Now
                };

                var created = await _repository.CreateAsync(content);
                return MapToDto(created);
            }
        }

        public async Task<bool> DeleteAsync(int contentId)
        {
            return await _repository.DeleteAsync(contentId);
        }

        public async Task<IEnumerable<string>> GetAvailableKeysAsync()
        {
            // Return enum values as strings
            return await Task.FromResult(Enum.GetNames<ContentKey>());
        }

        private static ContentDto MapToDto(Content content)
        {
            return new ContentDto
            {
                ContentId = content.ContentId,
                ContentKey = content.ContentKey,
                ContentValue = content.ContentValue,
                Category = content.Category,
                UpdatedBy = content.UpdatedBy,
                UpdatedByName = content.Admin?.FullName ?? content.Admin?.Username,
                UpdatedAt = content.UpdatedAt
            };
        }
    }
}
