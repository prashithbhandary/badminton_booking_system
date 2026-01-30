using System.ComponentModel.DataAnnotations;

namespace Velocity.API.Models
{
    public class Membership
    {
        public int Id { get; set; }

        [Required]
        public int UserId { get; set; }

        [Required]
        public int MembershipTypeId { get; set; }

        [Required]
        public DateTime StartDate { get; set; }

        [Required]
        public DateTime EndDate { get; set; }

        [Required]
        public decimal Amount { get; set; }

        public string Status { get; set; } = "Active"; // Active, Expired, Cancelled

        public string PaymentStatus { get; set; } = "Pending"; // Pending, Paid, Refunded

        public string PaymentMethod { get; set; } = string.Empty;

        public string PaymentReference { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        // Navigation properties
        public virtual User User { get; set; } = null!;
        public virtual MembershipType MembershipType { get; set; } = null!;
    }

    public class MembershipType
    {
        public int Id { get; set; }

        [Required]
        [StringLength(50)]
        public string Name { get; set; } = string.Empty;

        [Required]
        [StringLength(200)]
        public string Description { get; set; } = string.Empty;

        [Required]
        public decimal Price { get; set; }

        [Required]
        public int DurationInDays { get; set; }

        public decimal DiscountPercentage { get; set; } = 0;

        public int PriorityBookingHours { get; set; } = 0; // Hours before general public

        public bool IncludesCoaching { get; set; } = false;

        public int FreeCoachingSessions { get; set; } = 0;

        public bool IncludesTournaments { get; set; } = false;

        public bool IsActive { get; set; } = true;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        // Navigation properties
        public virtual ICollection<Membership> Memberships { get; set; } = new List<Membership>();
    }
}
