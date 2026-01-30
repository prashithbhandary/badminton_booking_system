using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Velocity.API.Models
{
    [Table("Courts")]
    public class Court
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int CourtId { get; set; }

        [Required]
        [MaxLength(50)]
        public string CourtName { get; set; } = string.Empty;

        [Required]
        [Column(TypeName = "decimal(10,2)")]
        public decimal PricePerHour { get; set; } = 300.00m;

        [Required]
        public bool IsActive { get; set; } = true;

        // Navigation property - one court has many bookings
        public virtual ICollection<Booking> Bookings { get; set; } = new List<Booking>();
    }
}
