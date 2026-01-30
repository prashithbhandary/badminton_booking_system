using Velocity.API.DTOs;

namespace Velocity.API.Services.Interfaces
{
    public interface IContentService
    {
        Task<IEnumerable<ContentDto>> GetAllAsync();
        Task<ContentDto?> GetByIdAsync(int contentId);
        Task<ContentDto?> GetByKeyAsync(string contentKey);
        Task<IEnumerable<ContentDto>> GetByCategoryAsync(string category);
        Task<ContentDto> CreateAsync(CreateContentRequest request, int adminId);
        Task<ContentDto> UpdateAsync(int contentId, UpdateContentRequest request, int adminId);
        Task<ContentDto> CreateOrUpdateAsync(CreateContentRequest request, int adminId);
        Task<bool> DeleteAsync(int contentId);
        Task<IEnumerable<string>> GetAvailableKeysAsync();
    }
}
