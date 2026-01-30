using Velocity.API.DTOs.Auth;
using Velocity.API.Models;

namespace Velocity.API.Services.Interfaces
{
    public interface IAuthService
    {
        Task<LoginResponse> LoginAsync(LoginRequest request);
        Task<LoginResponse> RefreshTokenAsync(string refreshToken);
        Task<bool> RevokeTokenAsync(string token, string reason = "Manual logout");
        Task<bool> IsTokenBlacklistedAsync(string token);
        Task CleanupExpiredTokensAsync();
        string GenerateJwtToken(Admin admin);
        string GenerateRefreshToken();
        bool VerifyPassword(string password, string passwordHash);
    }
}
