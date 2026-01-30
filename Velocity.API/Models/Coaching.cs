using System.ComponentModel.DataAnnotations;

namespace Velocity.API.Models
{
    public class Coach
    {
        public int Id { get; set; }

        [Required]
        [StringLength(50)]
        public string FirstName { get; set; } = string.Empty;

        [Required]
        [StringLength(50)]
        public string LastName { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        [StringLength(100)]
        public string Email { get; set; } = string.Empty;

        [Required]
        [StringLength(15)]
        public string PhoneNumber { get; set; } = string.Empty;

        [Required]
        [StringLength(200)]
        public string Bio { get; set; } = string.Empty;

        [Required]
        [StringLength(100)]
        public string Specialization { get; set; } = string.Empty;

        [Required]
        public string SkillLevels { get; set; } = string.Empty; // JSON array of skill levels

        [Required]
        public decimal HourlyRate { get; set; }

        public string? ProfileImageUrl { get; set; }

        public string? Certifications { get; set; } // JSON array of certifications

        public decimal Rating { get; set; } = 0;

        public int TotalReviews { get; set; } = 0;

        public int YearsOfExperience { get; set; } = 0;

        public bool IsAvailable { get; set; } = true;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        // Navigation properties
        public virtual ICollection<CoachingProgram> CoachingPrograms { get; set; } = new List<CoachingProgram>();
    }


    public class CoachingProgram
    {
        public int Id { get; set; }

        [Required]
        public int CoachId { get; set; }

        [Required]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;

        [Required]
        [StringLength(500)]
        public string Description { get; set; } = string.Empty;

        [Required]
        [StringLength(50)]
        public string SkillLevel { get; set; } = string.Empty; // Beginner, Intermediate, Advanced

        [Required]
        public int DurationInWeeks { get; set; }

        [Required]
        public int SessionsPerWeek { get; set; }

        [Required]
        public int SessionDurationInMinutes { get; set; }

        [Required]
        public decimal Price { get; set; }

        public int MaxParticipants { get; set; } = 10;

        public int CurrentParticipants { get; set; } = 0;

        [Required]
        public DateTime StartDate { get; set; }

        [Required]
        public DateTime EndDate { get; set; }

        public string Schedule { get; set; } = string.Empty; // JSON string of weekly schedule

        public bool IsActive { get; set; } = true;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        // Navigation properties
        public virtual Coach Coach { get; set; } = null!;
        public virtual ICollection<CoachingRegistration> Registrations { get; set; } = new List<CoachingRegistration>();
    }

    public class CoachingRegistration
    {
        public int Id { get; set; }

        [Required]
        public int UserId { get; set; }

        [Required]
        public int CoachingProgramId { get; set; }

        [Required]
        public decimal Amount { get; set; }

        public string Status { get; set; } = "Pending"; // Pending, Confirmed, Cancelled, Completed

        public string PaymentStatus { get; set; } = "Pending"; // Pending, Paid, Refunded

        public string PaymentMethod { get; set; } = string.Empty;

        public string PaymentReference { get; set; } = string.Empty;

        public string Notes { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        // Navigation properties
        public virtual User User { get; set; } = null!;
        public virtual CoachingProgram CoachingProgram { get; set; } = null!;
    }
}
