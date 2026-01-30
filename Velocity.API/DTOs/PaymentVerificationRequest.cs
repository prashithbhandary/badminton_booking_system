using System.ComponentModel.DataAnnotations;

namespace Velocity.API.DTOs
{
    /// <summary>
    /// Request to verify Razorpay payment signature
    /// </summary>
    public class PaymentVerificationRequest
    {
        [Required(ErrorMessage = "Payment ID is required")]
        public string RazorpayPaymentId { get; set; } = string.Empty;

        [Required(ErrorMessage = "Order ID is required")]
        public string RazorpayOrderId { get; set; } = string.Empty;

        [Required(ErrorMessage = "Signature is required")]
        public string RazorpaySignature { get; set; } = string.Empty;

        [Required]
        [Range(1, int.MaxValue, ErrorMessage = "Invalid booking ID")]
        public int BookingId { get; set; }
    }
}
