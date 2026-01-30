using System.ComponentModel.DataAnnotations;

namespace Velocity.API.DTOs.Admin
{
    public class AdminDto
    {
        public int AdminId { get; set; }
        public string Username { get; set; } = string.Empty;
        public string? FullName { get; set; }
        public string Role { get; set; } = string.Empty;
        public bool IsActive { get; set; }
        public DateTime? LastLoginAt { get; set; }
        public DateTime CreatedAt { get; set; }
    }

    public class CreateAdminRequest
    {
        [Required]
        [StringLength(50, MinimumLength = 3)]
        public string Username { get; set; } = string.Empty;

        [Required]
        [StringLength(100, MinimumLength = 6)]
        public string Password { get; set; } = string.Empty;

        [StringLength(100)]
        public string? FullName { get; set; }

        [Required]
        [RegularExpression("^(SUPER_ADMIN|ADMIN)$", ErrorMessage = "Role must be SUPER_ADMIN or ADMIN")]
        public string Role { get; set; } = "ADMIN";
    }

    public class UpdateAdminRequest
    {
        [StringLength(50)]
        public string? Username { get; set; }

        [StringLength(100)]
        public string? FullName { get; set; }

        [RegularExpression("^(SUPER_ADMIN|ADMIN)$", ErrorMessage = "Role must be SUPER_ADMIN or ADMIN")]
        public string? Role { get; set; }
    }

    public class ChangePasswordRequest
    {
        [Required]
        [StringLength(100, MinimumLength = 6)]
        public string NewPassword { get; set; } = string.Empty;
    }
}

