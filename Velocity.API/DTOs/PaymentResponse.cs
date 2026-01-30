namespace Velocity.API.DTOs
{
    /// <summary>
    /// Response containing Razorpay order details for frontend
    /// </summary>
    public class PaymentResponse
    {
        public string OrderId { get; set; } = string.Empty;
        public string RazorpayKeyId { get; set; } = string.Empty;
        public int BookingId { get; set; }
        public decimal Amount { get; set; }
        public string Currency { get; set; } = "INR";
        public string CustomerName { get; set; } = string.Empty;
        public string CustomerEmail { get; set; } = string.Empty;
        public string CustomerPhone { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public long AmountInPaise => (long)(Amount * 100);
    }
}
