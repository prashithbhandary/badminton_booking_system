using System.ComponentModel.DataAnnotations;

namespace Velocity.API.DTOs
{
    /// <summary>
    /// Request DTO for creating a booking
    /// User only provides date/time - NO courtId (auto-assigned by system)
    /// </summary>
    public class CreateBookingRequest
    {
        [Required(ErrorMessage = "Booking date is required")]
        [DataType(DataType.Date)]
        public DateTime BookingDate { get; set; }

        [Required(ErrorMessage = "Start time is required")]
        [DataType(DataType.Time)]
        public TimeSpan StartTime { get; set; }

        [Required(ErrorMessage = "End time is required")]
        [DataType(DataType.Time)]
        public TimeSpan EndTime { get; set; }

        [Required(ErrorMessage = "Phone number is required")]
        [Phone(ErrorMessage = "Invalid phone number format")]
        [StringLength(15, MinimumLength = 10, ErrorMessage = "Phone number must be between 10 and 15 digits")]
        [RegularExpression(@"^[0-9]{10,15}$", ErrorMessage = "Phone number must contain only digits")]
        public string CustomerPhone { get; set; } = string.Empty;

        [Required(ErrorMessage = "Email is required")]
        [EmailAddress(ErrorMessage = "Invalid email format")]
        [StringLength(100, ErrorMessage = "Email cannot exceed 100 characters")]
        public string CustomerEmail { get; set; } = string.Empty;

        [StringLength(100, ErrorMessage = "Name cannot exceed 100 characters")]
        public string? CustomerName { get; set; }
    }
}
