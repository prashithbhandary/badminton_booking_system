using Velocity.API.DTOs.Admin;

namespace Velocity.API.Services.Interfaces
{
    public interface IAdminManagementService
    {
        Task<List<AdminDto>> GetAllAdminsAsync();
        Task<AdminDto?> GetAdminByIdAsync(int id);
        Task<AdminDto> CreateAdminAsync(CreateAdminRequest request);
        Task<AdminDto> UpdateAdminAsync(int id, UpdateAdminRequest request);
        Task ChangePasswordAsync(int id, string newPassword);
        Task DeactivateAdminAsync(int id);
        Task ActivateAdminAsync(int id);
        Task DeleteAdminAsync(int id);
    }
}

