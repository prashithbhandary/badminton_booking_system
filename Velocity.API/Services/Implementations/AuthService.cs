using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Velocity.API.Data;
using Velocity.API.DTOs.Auth;
using Velocity.API.Models;
using Velocity.API.Services.Interfaces;

namespace Velocity.API.Services.Implementations
{
    public class AuthService : IAuthService
    {
        private readonly VelocityDbContext _context;
        private readonly IConfiguration _configuration;

        public AuthService(VelocityDbContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        public async Task<LoginResponse> LoginAsync(LoginRequest request)
        {
            try
            {
                // Find admin by username
                var admin = await _context.Admins
                    .FirstOrDefaultAsync(a => a.Username == request.Username && a.IsActive);

                if (admin == null)
                {
                    return new LoginResponse
                    {
                        Success = false,
                        Message = "Invalid username or password"
                    };
                }

                // Verify password
                if (!VerifyPassword(request.Password, admin.PasswordHash))
                {
                    return new LoginResponse
                    {
                        Success = false,
                        Message = "Invalid username or password"
                    };
                }

                // Update last login time
                admin.LastLoginAt = DateTime.Now;
                await _context.SaveChangesAsync();

                // Generate JWT token
                var token = GenerateJwtToken(admin);

                // Generate refresh token
                var refreshToken = GenerateRefreshToken();

                // Store refresh token in database
                var refreshTokenEntity = new RefreshToken
                {
                    AdminId = admin.AdminId,
                    Token = refreshToken,
                    ExpiresAt = DateTime.Now.AddDays(30), // 30 days
                    CreatedAt = DateTime.Now
                };

                _context.RefreshTokens.Add(refreshTokenEntity);
                await _context.SaveChangesAsync();

                return new LoginResponse
                {
                    Success = true,
                    Message = "Login successful",
                    Token = token,
                    RefreshToken = refreshToken,
                    Admin = new AuthAdminDto
                    {
                        AdminId = admin.AdminId,
                        Username = admin.Username,
                        FullName = admin.FullName,
                        Role = admin.Role,
                        LastLoginAt = admin.LastLoginAt
                    }
                };
            }
            catch (Exception ex)
            {
                return new LoginResponse
                {
                    Success = false,
                    Message = $"Login failed: {ex.Message}"
                };
            }
        }

        public async Task<LoginResponse> RefreshTokenAsync(string refreshToken)
        {
            try
            {
                // Find refresh token in database
                var storedToken = await _context.RefreshTokens
                    .Include(rt => rt.Admin)
                    .FirstOrDefaultAsync(rt => rt.Token == refreshToken);

                if (storedToken == null)
                {
                    return new LoginResponse
                    {
                        Success = false,
                        Message = "Invalid refresh token"
                    };
                }

                // Check if token is expired
                if (storedToken.IsExpired)
                {
                    return new LoginResponse
                    {
                        Success = false,
                        Message = "Refresh token expired"
                    };
                }

                // Check if token is revoked
                if (storedToken.IsRevoked)
                {
                    return new LoginResponse
                    {
                        Success = false,
                        Message = "Refresh token has been revoked"
                    };
                }

                // Check if admin is still active
                if (!storedToken.Admin.IsActive)
                {
                    return new LoginResponse
                    {
                        Success = false,
                        Message = "Admin account is inactive"
                    };
                }

                // Generate new JWT token
                var newToken = GenerateJwtToken(storedToken.Admin);

                // Generate new refresh token
                var newRefreshToken = GenerateRefreshToken();

                // Revoke old refresh token
                storedToken.RevokedAt = DateTime.Now;
                storedToken.ReplacedByToken = newRefreshToken;

                // Create new refresh token
                var newRefreshTokenEntity = new RefreshToken
                {
                    AdminId = storedToken.AdminId,
                    Token = newRefreshToken,
                    ExpiresAt = DateTime.Now.AddDays(30),
                    CreatedAt = DateTime.Now
                };

                _context.RefreshTokens.Add(newRefreshTokenEntity);
                await _context.SaveChangesAsync();

                return new LoginResponse
                {
                    Success = true,
                    Message = "Token refreshed successfully",
                    Token = newToken,
                    RefreshToken = newRefreshToken,
                    Admin = new AuthAdminDto
                    {
                        AdminId = storedToken.Admin.AdminId,
                        Username = storedToken.Admin.Username,
                        FullName = storedToken.Admin.FullName,
                        Role = storedToken.Admin.Role,
                        LastLoginAt = storedToken.Admin.LastLoginAt
                    }
                };
            }
            catch (Exception ex)
            {
                return new LoginResponse
                {
                    Success = false,
                    Message = $"Token refresh failed: {ex.Message}"
                };
            }
        }

        public async Task<bool> RevokeTokenAsync(string token, string reason = "Manual logout")
        {
            try
            {
                // Parse token to get expiry
                var handler = new JwtSecurityTokenHandler();
                JwtSecurityToken? jwtToken = null;

                try
                {
                    jwtToken = handler.ReadJwtToken(token);
                }
                catch
                {
                    // Invalid token format
                    return false;
                }

                // Add token to blacklist
                var blacklistEntry = new TokenBlacklist
                {
                    Token = token,
                    BlacklistedAt = DateTime.Now,
                    ExpiresAt = jwtToken.ValidTo,
                    Reason = reason
                };

                _context.TokenBlacklist.Add(blacklistEntry);
                await _context.SaveChangesAsync();

                return true;
            }
            catch
            {
                return false;
            }
        }

        public async Task<bool> IsTokenBlacklistedAsync(string token)
        {
            var now = DateTime.Now;
            return await _context.TokenBlacklist
                .AnyAsync(t => t.Token == token && t.ExpiresAt > now);
        }

        public async Task CleanupExpiredTokensAsync()
        {
            var now = DateTime.Now;

            // Remove expired blacklisted tokens
            var expiredBlacklist = await _context.TokenBlacklist
                .Where(t => t.ExpiresAt < now)
                .ToListAsync();

            _context.TokenBlacklist.RemoveRange(expiredBlacklist);

            // Remove expired refresh tokens
            var expiredRefresh = await _context.RefreshTokens
                .Where(rt => rt.ExpiresAt < now)
                .ToListAsync();

            _context.RefreshTokens.RemoveRange(expiredRefresh);

            await _context.SaveChangesAsync();
        }

        public string GenerateJwtToken(Admin admin)
        {
            var jwtSettings = _configuration.GetSection("JwtSettings");
            var secretKey = jwtSettings["SecretKey"];
            var issuer = jwtSettings["Issuer"];
            var audience = jwtSettings["Audience"];
            var expiryMinutes = int.Parse(jwtSettings["ExpiryMinutes"] ?? "1440");

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey!));
            var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var claims = new[]
            {
                new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()),
                new Claim(ClaimTypes.NameIdentifier, admin.AdminId.ToString()),
                new Claim(ClaimTypes.Name, admin.Username),
                new Claim(ClaimTypes.Role, admin.Role),
                new Claim("FullName", admin.FullName ?? string.Empty)
            };

            var token = new JwtSecurityToken(
                issuer: issuer,
                audience: audience,
                claims: claims,
                expires: DateTime.Now.AddMinutes(expiryMinutes),
                signingCredentials: credentials
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }

        public string GenerateRefreshToken()
        {
            var randomNumber = new byte[64];
            using var rng = RandomNumberGenerator.Create();
            rng.GetBytes(randomNumber);
            return Convert.ToBase64String(randomNumber);
        }

        public bool VerifyPassword(string password, string passwordHash)
        {
            return BCrypt.Net.BCrypt.Verify(password, passwordHash);
        }
    }
}
