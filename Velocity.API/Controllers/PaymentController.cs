using Microsoft.AspNetCore.Mvc;
using Velocity.API.DTOs;
using Velocity.API.Services.Interfaces;

namespace Velocity.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Produces("application/json")]
    public class PaymentController : ControllerBase
    {
        private readonly IPaymentService _paymentService;
        private readonly ILogger<PaymentController> _logger;

        public PaymentController(
            IPaymentService paymentService,
            ILogger<PaymentController> logger)
        {
            _paymentService = paymentService;
            _logger = logger;
        }

        /// <summary>
        /// Creates a Razorpay payment order for a locked booking
        /// </summary>
        /// <param name="request">Payment request containing booking ID and amount</param>
        /// <returns>Razorpay order details for frontend</returns>
        [HttpPost("create-order")]
        [ProducesResponseType(typeof(PaymentResponse), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ErrorResponse), StatusCodes.Status400BadRequest)]
        [ProducesResponseType(typeof(ErrorResponse), StatusCodes.Status500InternalServerError)]
        public async Task<IActionResult> CreatePaymentOrder([FromBody] PaymentRequest request)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(new ErrorResponse
                    {
                        Success = false,
                        Message = "Invalid request data",
                        Errors = ModelState.Values
                            .SelectMany(v => v.Errors)
                            .Select(e => e.ErrorMessage)
                            .ToList()
                    });
                }

                var response = await _paymentService.CreatePaymentOrderAsync(request);

                _logger.LogInformation(
                    "Payment order created for BookingId: {BookingId}, OrderId: {OrderId}",
                    request.BookingId, response.OrderId);

                return Ok(response);
            }
            catch (InvalidOperationException ex)
            {
                _logger.LogWarning(ex, "Invalid operation while creating payment order");
                return BadRequest(new ErrorResponse
                {
                    Success = false,
                    Message = ex.Message
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error creating payment order");
                return StatusCode(500, new ErrorResponse
                {
                    Success = false,
                    Message = "An error occurred while creating payment order. Please try again."
                });
            }
        }

        /// <summary>
        /// Verifies Razorpay payment signature and confirms booking
        /// </summary>
        /// <param name="request">Payment verification request with Razorpay IDs and signature</param>
        /// <returns>Verification result</returns>
        [HttpPost("verify")]
        [ProducesResponseType(typeof(SuccessResponse), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ErrorResponse), StatusCodes.Status400BadRequest)]
        [ProducesResponseType(typeof(ErrorResponse), StatusCodes.Status500InternalServerError)]
        public async Task<IActionResult> VerifyPayment([FromBody] PaymentVerificationRequest request)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return BadRequest(new ErrorResponse
                    {
                        Success = false,
                        Message = "Invalid request data",
                        Errors = ModelState.Values
                            .SelectMany(v => v.Errors)
                            .Select(e => e.ErrorMessage)
                            .ToList()
                    });
                }

                bool isValid = await _paymentService.VerifyPaymentSignatureAsync(request);

                if (isValid)
                {
                    _logger.LogInformation(
                        "Payment verified successfully for BookingId: {BookingId}, PaymentId: {PaymentId}",
                        request.BookingId, request.RazorpayPaymentId);

                    return Ok(new SuccessResponse
                    {
                        Success = true,
                        Message = "Payment verified successfully. Your booking is confirmed!",
                        Data = new { bookingId = request.BookingId }
                    });
                }
                else
                {
                    _logger.LogWarning(
                        "Payment verification failed for BookingId: {BookingId}",
                        request.BookingId);

                    return BadRequest(new ErrorResponse
                    {
                        Success = false,
                        Message = "Payment verification failed. Invalid signature."
                    });
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error verifying payment");
                return StatusCode(500, new ErrorResponse
                {
                    Success = false,
                    Message = "An error occurred while verifying payment. Please contact support."
                });
            }
        }

        /// <summary>
        /// Webhook endpoint for Razorpay payment callbacks
        /// </summary>
        /// <param name="signature">X-Razorpay-Signature header</param>
        [HttpPost("webhook")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<IActionResult> RazorpayWebhook(
            [FromHeader(Name = "X-Razorpay-Signature")] string signature)
        {
            try
            {
                using var reader = new StreamReader(Request.Body);
                string payload = await reader.ReadToEndAsync();

                bool success = await _paymentService.HandleWebhookAsync(payload, signature);

                if (success)
                {
                    return Ok();
                }
                else
                {
                    return BadRequest();
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error processing Razorpay webhook");
                return StatusCode(500);
            }
        }
    }
}
