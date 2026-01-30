using Microsoft.EntityFrameworkCore;
using Velocity.API.Data;
using Velocity.API.DTOs.Admin;
using Velocity.API.Models;
using Velocity.API.Services.Interfaces;

namespace Velocity.API.Services.Implementations
{
    public class AdminManagementService : IAdminManagementService
    {
        private readonly VelocityDbContext _context;
        private readonly ILogger<AdminManagementService> _logger;

        public AdminManagementService(
            VelocityDbContext context,
            ILogger<AdminManagementService> logger)
        {
            _context = context;
            _logger = logger;
        }

        public async Task<List<AdminDto>> GetAllAdminsAsync()
        {
            return await _context.Admins
                .Select(a => new AdminDto
                {
                    AdminId = a.AdminId,
                    Username = a.Username,
                    FullName = a.FullName,
                    Role = a.Role,
                    IsActive = a.IsActive,
                    LastLoginAt = a.LastLoginAt,
                    CreatedAt = a.CreatedAt
                })
                .OrderByDescending(a => a.CreatedAt)
                .ToListAsync();
        }

        public async Task<AdminDto?> GetAdminByIdAsync(int id)
        {
            return await _context.Admins
                .Where(a => a.AdminId == id)
                .Select(a => new AdminDto
                {
                    AdminId = a.AdminId,
                    Username = a.Username,
                    FullName = a.FullName,
                    Role = a.Role,
                    IsActive = a.IsActive,
                    LastLoginAt = a.LastLoginAt,
                    CreatedAt = a.CreatedAt
                })
                .FirstOrDefaultAsync();
        }

        public async Task<AdminDto> CreateAdminAsync(CreateAdminRequest request)
        {
            // Check if username already exists
            var existingAdmin = await _context.Admins
                .FirstOrDefaultAsync(a => a.Username == request.Username);

            if (existingAdmin != null)
            {
                throw new InvalidOperationException($"Username '{request.Username}' already exists");
            }

            // Hash password
            var passwordHash = BCrypt.Net.BCrypt.HashPassword(request.Password);

            var admin = new Models.Admin
            {
                Username = request.Username,
                PasswordHash = passwordHash,
                FullName = request.FullName,
                Role = request.Role,
                IsActive = true,
                CreatedAt = DateTime.Now
            };

            _context.Admins.Add(admin);
            await _context.SaveChangesAsync();

            _logger.LogInformation("Admin created: {Username} with role {Role}", admin.Username, admin.Role);

            return new AdminDto
            {
                AdminId = admin.AdminId,
                Username = admin.Username,
                FullName = admin.FullName,
                Role = admin.Role,
                IsActive = admin.IsActive,
                LastLoginAt = admin.LastLoginAt,
                CreatedAt = admin.CreatedAt
            };
        }

        public async Task<AdminDto> UpdateAdminAsync(int id, UpdateAdminRequest request)
        {
            var admin = await _context.Admins.FindAsync(id);
            if (admin == null)
            {
                throw new KeyNotFoundException($"Admin with ID {id} not found");
            }

            // Check if new username is taken (if changing username)
            if (!string.IsNullOrEmpty(request.Username) && request.Username != admin.Username)
            {
                var existingAdmin = await _context.Admins
                    .FirstOrDefaultAsync(a => a.Username == request.Username);

                if (existingAdmin != null)
                {
                    throw new InvalidOperationException($"Username '{request.Username}' already exists");
                }

                admin.Username = request.Username;
            }

            // Update fields if provided
            if (!string.IsNullOrEmpty(request.FullName))
            {
                admin.FullName = request.FullName;
            }

            if (!string.IsNullOrEmpty(request.Role))
            {
                admin.Role = request.Role;
            }

            await _context.SaveChangesAsync();

            _logger.LogInformation("Admin updated: {AdminId}", id);

            return new AdminDto
            {
                AdminId = admin.AdminId,
                Username = admin.Username,
                FullName = admin.FullName,
                Role = admin.Role,
                IsActive = admin.IsActive,
                LastLoginAt = admin.LastLoginAt,
                CreatedAt = admin.CreatedAt
            };
        }

        public async Task ChangePasswordAsync(int id, string newPassword)
        {
            var admin = await _context.Admins.FindAsync(id);
            if (admin == null)
            {
                throw new KeyNotFoundException($"Admin with ID {id} not found");
            }

            admin.PasswordHash = BCrypt.Net.BCrypt.HashPassword(newPassword);
            await _context.SaveChangesAsync();

            _logger.LogInformation("Password changed for admin: {AdminId}", id);
        }

        public async Task DeactivateAdminAsync(int id)
        {
            var admin = await _context.Admins.FindAsync(id);
            if (admin == null)
            {
                throw new KeyNotFoundException($"Admin with ID {id} not found");
            }

            // Prevent deactivating the last SUPER_ADMIN
            if (admin.Role == "SUPER_ADMIN")
            {
                var superAdminCount = await _context.Admins
                    .CountAsync(a => a.Role == "SUPER_ADMIN" && a.IsActive);

                if (superAdminCount <= 1)
                {
                    throw new InvalidOperationException("Cannot deactivate the last active SUPER_ADMIN");
                }
            }

            admin.IsActive = false;
            await _context.SaveChangesAsync();

            _logger.LogInformation("Admin deactivated: {AdminId}", id);
        }

        public async Task ActivateAdminAsync(int id)
        {
            var admin = await _context.Admins.FindAsync(id);
            if (admin == null)
            {
                throw new KeyNotFoundException($"Admin with ID {id} not found");
            }

            admin.IsActive = true;
            await _context.SaveChangesAsync();

            _logger.LogInformation("Admin activated: {AdminId}", id);
        }

        public async Task DeleteAdminAsync(int id)
        {
            var admin = await _context.Admins.FindAsync(id);
            if (admin == null)
            {
                throw new KeyNotFoundException($"Admin with ID {id} not found");
            }

            // Prevent deleting the last SUPER_ADMIN
            if (admin.Role == "SUPER_ADMIN")
            {
                var superAdminCount = await _context.Admins
                    .CountAsync(a => a.Role == "SUPER_ADMIN" && a.AdminId != id);

                if (superAdminCount == 0)
                {
                    throw new InvalidOperationException("Cannot delete the last SUPER_ADMIN");
                }
            }

            _context.Admins.Remove(admin);
            await _context.SaveChangesAsync();

            _logger.LogInformation("Admin deleted: {AdminId}", id);
        }
    }
}

