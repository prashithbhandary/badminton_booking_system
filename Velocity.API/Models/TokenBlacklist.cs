using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Velocity.API.Models
{
    [Table("TokenBlacklist")]
    public class TokenBlacklist
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int Id { get; set; }

        [Required]
        [MaxLength(500)]
        public string Token { get; set; } = string.Empty;

        [Required]
        public DateTime BlacklistedAt { get; set; } = DateTime.Now;

        [Required]
        public DateTime ExpiresAt { get; set; }

        [MaxLength(200)]
        public string? Reason { get; set; }

        public int? AdminId { get; set; }

        public bool IsExpired => DateTime.Now >= ExpiresAt;
    }
}

