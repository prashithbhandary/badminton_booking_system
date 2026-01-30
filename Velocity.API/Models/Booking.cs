using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Velocity.API.Models
{
    [Table("Bookings")]
    public class Booking
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int BookingId { get; set; }

        [Required]
        [ForeignKey(nameof(Court))]
        public int CourtId { get; set; }

        [Required]
        [Column(TypeName = "date")]
        public DateTime BookingDate { get; set; }

        [Required]
        [Column(TypeName = "time")]
        public TimeSpan StartTime { get; set; }

        [Required]
        [Column(TypeName = "time")]
        public TimeSpan EndTime { get; set; }

        [Required]
        [MaxLength(15)]
        [Phone]
        public string CustomerPhone { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        [EmailAddress]
        public string CustomerEmail { get; set; } = string.Empty;

        [MaxLength(100)]
        public string? CustomerName { get; set; }

        [Required]
        [Column(TypeName = "decimal(10,2)")]
        public decimal TotalPrice { get; set; }

        [Required]
        [MaxLength(20)]
        public BookingStatus BookingStatus { get; set; } = BookingStatus.TEMP_LOCKED;

        public DateTime? LockStartTime { get; set; }

        public DateTime? LockExpiryTime { get; set; }

        [Required]
        [MaxLength(20)]
        public PaymentStatus PaymentStatus { get; set; } = PaymentStatus.PENDING;

        [Required]
        public DateTime CreatedAt { get; set; } = DateTime.Now;

        [Timestamp] // For optimistic concurrency control
        public byte[]? RowVersion { get; set; }

        // Alternative to Timestamp - manual version tracking
        public int Version { get; set; } = 0;

        // Navigation property - many bookings belong to one court
        public virtual Court Court { get; set; } = null!;

        // Optional: Link to customer
        public int? CustomerId { get; set; }

        [ForeignKey(nameof(CustomerId))]
        public virtual Customer? Customer { get; set; }
        public string? RazorpayOrderId { get; set; }
        public string? RazorpayPaymentId { get; set; }
        public DateTime? PaymentDate { get; set; }
    }

    // Enums for better type safety
    public enum BookingStatus
    {
        TEMP_LOCKED,
        CONFIRMED,
        CANCELLED,
        COMPLETED
    }

    public enum PaymentStatus
    {
        PENDING,
        PAID,
        REFUNDED
    }
}
