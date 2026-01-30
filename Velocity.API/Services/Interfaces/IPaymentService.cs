using Velocity.API.DTOs;

namespace Velocity.API.Services.Interfaces
{
    public interface IPaymentService
    {
        /// <summary>
        /// Creates a Razorpay order for payment
        /// </summary>
        Task<PaymentResponse> CreatePaymentOrderAsync(PaymentRequest request);

        /// <summary>
        /// Verifies Razorpay payment signature and updates booking
        /// </summary>
        Task<bool> VerifyPaymentSignatureAsync(PaymentVerificationRequest request);

        /// <summary>
        /// Handles Razorpay webhook callbacks
        /// </summary>
        Task<bool> HandleWebhookAsync(string payload, string signature);
    }
}
