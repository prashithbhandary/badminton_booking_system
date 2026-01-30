using Razorpay.Api;
using System.Security.Cryptography;
using System.Text;
using Velocity.API.Data;
using Velocity.API.DTOs;
using Velocity.API.Models;
using Velocity.API.Repositories.Interfaces;
using Velocity.API.Services.Interfaces;

namespace Velocity.API.Services.Implementations
{
    public class PaymentService : IPaymentService
    {
        private readonly string _keyId;
        private readonly string _keySecret;
        private readonly string _webhookSecret;
        private readonly VelocityDbContext _context;
        private readonly IBookingRepository _bookingRepo;
        private readonly IBookingHubService _hubService;
        private readonly ILogger<PaymentService> _logger;

        public PaymentService(
            IConfiguration configuration,
            VelocityDbContext context,
            IBookingRepository bookingRepo,
            IBookingHubService hubService,
            ILogger<PaymentService> logger)
        {
            _keyId = configuration["Razorpay:KeyId"]
                ?? throw new InvalidOperationException("Razorpay:KeyId not configured");
            _keySecret = configuration["Razorpay:KeySecret"]
                ?? throw new InvalidOperationException("Razorpay:KeySecret not configured");
            _webhookSecret = configuration["Razorpay:WebhookSecret"] ?? "";
            _context = context;
            _bookingRepo = bookingRepo;
            _hubService = hubService;
            _logger = logger;
        }

        public async Task<PaymentResponse> CreatePaymentOrderAsync(PaymentRequest request)
        {
            try
            {
                // Validate booking exists and is in correct state
                var booking = await _bookingRepo.GetByIdAsync(request.BookingId);
                if (booking == null)
                {
                    throw new InvalidOperationException("Booking not found");
                }

                // Check booking is in TEMP_LOCKED state
                if (booking.BookingStatus != BookingStatus.TEMP_LOCKED)
                {
                    throw new InvalidOperationException(
                        $"Booking is not in locked state. Current status: {booking.BookingStatus}");
                }

                // Check lock hasn't expired
                if (booking.LockExpiryTime == null || booking.LockExpiryTime < DateTime.Now)
                {
                    throw new InvalidOperationException(
                        "Booking lock has expired. Please try booking again.");
                }

                // Validate amount matches booking total
                if (Math.Abs(request.Amount - booking.TotalPrice) > 0.01m)
                {
                    throw new InvalidOperationException(
                        $"Amount mismatch. Expected: ₹{booking.TotalPrice}, Received: ₹{request.Amount}");
                }

                // Create Razorpay client
                RazorpayClient client = new RazorpayClient(_keyId, _keySecret);

                // Prepare order options
                Dictionary<string, object> options = new Dictionary<string, object>
                {
                    { "amount", (long)(request.Amount * 100) }, // Convert to paise
                    { "currency", "INR" },
                    { "receipt", $"rcpt_{booking.BookingId}_{DateTime.Now.Ticks}" },
                    { "payment_capture", 1 }, // Auto-capture payment
                    { "notes", new Dictionary<string, string>
                        {
                            { "booking_id", booking.BookingId.ToString() },
                            { "court_id", booking.CourtId.ToString() },
                            { "booking_date", booking.BookingDate.ToString("yyyy-MM-dd") },
                            { "customer_phone", booking.CustomerPhone ?? "" }
                        }
                    }
                };

                // Create Razorpay order
                Order order = client.Order.Create(options);
                string orderId = order["id"].ToString();

                // Store order ID in booking
                booking.RazorpayOrderId = orderId;
                await _bookingRepo.UpdateAsync(booking);

                _logger.LogInformation(
                    "Razorpay order created successfully. OrderId: {OrderId}, BookingId: {BookingId}, Amount: ₹{Amount}",
                    orderId, booking.BookingId, request.Amount);

                // Return payment details for frontend
                return new PaymentResponse
                {
                    OrderId = orderId,
                    RazorpayKeyId = _keyId,
                    BookingId = booking.BookingId,
                    Amount = request.Amount,
                    Currency = "INR",
                    CustomerName = booking.CustomerName ?? "",
                    CustomerEmail = booking.CustomerEmail ?? "",
                    CustomerPhone = booking.CustomerPhone ?? "",
                    Description = $"Booking for {booking.Court?.CourtName} on {booking.BookingDate:dd MMM yyyy}"
                };
            }
            catch (Exception ex)
            {
                _logger.LogError(ex,
                    "Error creating Razorpay order for BookingId: {BookingId}",
                    request.BookingId);
                throw;
            }
        }

        public async Task<bool> VerifyPaymentSignatureAsync(PaymentVerificationRequest request)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();

            try
            {
                // Step 1: Verify signature
                string expectedSignature = CalculateSignature(
                    request.RazorpayOrderId,
                    request.RazorpayPaymentId);

                if (expectedSignature != request.RazorpaySignature)
                {
                    _logger.LogWarning(
                        "Invalid payment signature. BookingId: {BookingId}, PaymentId: {PaymentId}",
                        request.BookingId, request.RazorpayPaymentId);
                    return false;
                }

                // Step 2: Get booking
                var booking = await _bookingRepo.GetByIdAsync(request.BookingId);
                if (booking == null)
                {
                    _logger.LogError("Booking not found: {BookingId}", request.BookingId);
                    return false;
                }

                // Step 3: Validate booking state
                if (booking.RazorpayOrderId != request.RazorpayOrderId)
                {
                    _logger.LogWarning(
                        "Order ID mismatch. Expected: {Expected}, Received: {Received}",
                        booking.RazorpayOrderId, request.RazorpayOrderId);
                    return false;
                }

                if (booking.BookingStatus == BookingStatus.CONFIRMED)
                {
                    _logger.LogInformation(
                        "Booking already confirmed. BookingId: {BookingId}",
                        request.BookingId);
                    return true; // Idempotent - already processed
                }

                // Step 4: Update booking to CONFIRMED
                booking.BookingStatus = BookingStatus.CONFIRMED;
                booking.PaymentStatus = PaymentStatus.PAID;
                booking.RazorpayPaymentId = request.RazorpayPaymentId;
                booking.PaymentDate = DateTime.Now;

                await _bookingRepo.UpdateAsync(booking);

                await transaction.CommitAsync();

                // Step 5: Notify all clients via SignalR
                await _hubService.NotifyBookingConfirmed(
                    booking.BookingDate.ToString("yyyy-MM-dd"),
                    booking.CourtId,
                    booking.Court?.CourtName ?? $"Court {booking.CourtId}"
                );

                _logger.LogInformation(
                    "Payment verified and booking confirmed. BookingId: {BookingId}, PaymentId: {PaymentId}, Amount: ₹{Amount}",
                    request.BookingId, request.RazorpayPaymentId, booking.TotalPrice);

                return true;
            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();
                _logger.LogError(ex,
                    "Error verifying payment for BookingId: {BookingId}",
                    request.BookingId);
                return false;
            }
        }

        public async Task<bool> HandleWebhookAsync(string payload, string signature)
        {
            try
            {
                // Verify webhook signature
                if (!VerifyWebhookSignature(payload, signature))
                {
                    _logger.LogWarning("Invalid webhook signature");
                    return false;
                }

                // Parse webhook payload
                var webhookEvent = System.Text.Json.JsonSerializer.Deserialize<Dictionary<string, object>>(payload);
                if (webhookEvent == null)
                {
                    _logger.LogWarning("Invalid webhook payload");
                    return false;
                }

                string eventType = webhookEvent["event"]?.ToString() ?? "";

                _logger.LogInformation("Received Razorpay webhook: {EventType}", eventType);

                // Handle different event types
                switch (eventType)
                {
                    case "payment.captured":
                        // Payment successful - already handled in VerifyPaymentSignatureAsync
                        break;

                    case "payment.failed":
                        // Handle payment failure
                        await HandlePaymentFailureAsync(webhookEvent);
                        break;

                    case "order.paid":
                        // Order paid - can be used for reconciliation
                        break;

                    default:
                        _logger.LogInformation("Unhandled webhook event type: {EventType}", eventType);
                        break;
                }

                return true;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error handling Razorpay webhook");
                return false;
            }
        }

        private string CalculateSignature(string orderId, string paymentId)
        {
            string payload = $"{orderId}|{paymentId}";

            using (var hmac = new HMACSHA256(Encoding.UTF8.GetBytes(_keySecret)))
            {
                byte[] hashBytes = hmac.ComputeHash(Encoding.UTF8.GetBytes(payload));
                return BitConverter.ToString(hashBytes).Replace("-", "").ToLower();
            }
        }

        private bool VerifyWebhookSignature(string payload, string signature)
        {
            if (string.IsNullOrEmpty(_webhookSecret))
            {
                _logger.LogWarning("Webhook secret not configured");
                return true; // Skip verification if not configured
            }

            using (var hmac = new HMACSHA256(Encoding.UTF8.GetBytes(_webhookSecret)))
            {
                byte[] hashBytes = hmac.ComputeHash(Encoding.UTF8.GetBytes(payload));
                string expectedSignature = BitConverter.ToString(hashBytes).Replace("-", "").ToLower();
                return expectedSignature == signature;
            }
        }

        private async Task HandlePaymentFailureAsync(Dictionary<string, object> webhookEvent)
        {
            try
            {
                // Extract payment details from webhook
                // Note: Implement based on your failure handling strategy
                _logger.LogInformation("Payment failure event received");

                // Could potentially unlock the booking here if needed
                // But typically the 5-minute lock expiry handles this
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error handling payment failure");
            }
        }
    }
}
