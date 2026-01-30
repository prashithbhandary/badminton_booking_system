using System.ComponentModel.DataAnnotations;

namespace Velocity.API.DTOs.Court
{
    public class CourtDto
    {
        public int CourtId { get; set; }
        public string CourtName { get; set; } = string.Empty;
        public decimal PricePerHour { get; set; }
        public bool IsActive { get; set; }
    }

    public class CreateCourtRequest
    {
        [Required]
        [StringLength(50, MinimumLength = 3)]
        public string CourtName { get; set; } = string.Empty;

        [Required]
        [Range(0.01, 10000.00)]
        public decimal PricePerHour { get; set; } = 300.00m;

        public bool IsActive { get; set; } = true;
    }

    public class UpdateCourtRequest
    {
        [StringLength(50, MinimumLength = 3)]
        public string? CourtName { get; set; }

        [Range(0.01, 10000.00)]
        public decimal? PricePerHour { get; set; }

        public bool? IsActive { get; set; }
    }
}

