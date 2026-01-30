using Velocity.API.Models;

namespace Velocity.API.Repositories.Interfaces
{
    public interface IContentRepository
    {
        Task<IEnumerable<Content>> GetAllAsync();
        Task<Content?> GetByIdAsync(int contentId);
        Task<Content?> GetByKeyAsync(string contentKey);
        Task<IEnumerable<Content>> GetByCategoryAsync(string category);
        Task<Content> CreateAsync(Content content);
        Task<Content> UpdateAsync(Content content);
        Task<bool> DeleteAsync(int contentId);
        Task<bool> ContentKeyExistsAsync(string contentKey, int? excludeId = null);
    }
}
