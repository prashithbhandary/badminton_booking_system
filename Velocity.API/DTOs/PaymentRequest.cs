using System.ComponentModel.DataAnnotations;

namespace Velocity.API.DTOs
{
    /// <summary>
    /// Request to create a Razorpay payment order
    /// </summary>
    public class PaymentRequest
    {
        [Required]
        [Range(1, int.MaxValue, ErrorMessage = "Invalid booking ID")]
        public int BookingId { get; set; }

        [Required]
        [Range(1, 100000, ErrorMessage = "Amount must be between ₹1 and ₹100,000")]
        public decimal Amount { get; set; }

        public string Currency { get; set; } = "INR";
    }
}
