using Microsoft.AspNetCore.Mvc;
using Velocity.API.DTOs;
using Velocity.API.Services.Interfaces;

namespace Velocity.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BookingsController : ControllerBase
    {
        private readonly IBookingService _bookingService;
        private readonly ILogger<BookingsController> _logger;

        public BookingsController(
            IBookingService bookingService,
            ILogger<BookingsController> logger)
        {
            _bookingService = bookingService;
            _logger = logger;
        }

        /// <summary>
        /// Check court availability for a specific date and time
        /// </summary>
        /// <param name="date">Booking date (YYYY-MM-DD)</param>
        /// <param name="startTime">Start time (HH:mm:ss)</param>
        /// <param name="endTime">End time (HH:mm:ss)</param>
        /// <returns>Availability information with count of available courts</returns>
        [HttpGet("availability")]
        [ProducesResponseType(typeof(AvailabilityResponse), StatusCodes.Status200OK)]
        public async Task<ActionResult<AvailabilityResponse>> GetAvailability(
            [FromQuery] DateTime date,
            [FromQuery] TimeSpan startTime,
            [FromQuery] TimeSpan endTime)
        {
            try
            {
                var availability = await _bookingService.CheckAvailabilityAsync(date, startTime, endTime);
                return Ok(availability);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error checking availability");
                return StatusCode(500, new { message = "Error checking availability" });
            }
        }

        /// <summary>
        /// Get availability for all time slots on a specific date (BATCH)
        /// </summary>
        [HttpGet("availability/date/{date}")]
        public async Task<ActionResult<List<TimeSlotAvailabilityDto>>> GetDateAvailability(string date)
        {
            try
            {
                if (!DateOnly.TryParse(date, out DateOnly bookingDate))
                {
                    return BadRequest(new ErrorResponse
                    {
                        Success = false,
                        Message = "Invalid date format. Use YYYY-MM-DD",
                        Errors = new List<string> { $"Date '{date}' is not valid" }
                    });
                }

                var slots = new List<TimeSlotAvailabilityDto>();

                // Convert DateOnly to DateTime for your BookingService
                DateTime dateTime = bookingDate.ToDateTime(TimeOnly.MinValue);

                // Operating hours: 6:00 AM to 10:00 PM (last slot starts at 9:00 PM)
                for (int hour = 6; hour < 22; hour++)
                {
                    var startTime = TimeSpan.FromHours(hour);
                    var endTime = TimeSpan.FromHours(hour + 1);

                    // Call your existing CheckAvailabilityAsync method
                    var result = await _bookingService.CheckAvailabilityAsync(dateTime, startTime, endTime);

                    // Format display time (12-hour format)
                    int displayHour = hour == 0 ? 12 : hour > 12 ? hour - 12 : hour;
                    string period = hour >= 12 ? "PM" : "AM";
                    string displayTime = $"{displayHour}:00 {period}";

                    slots.Add(new TimeSlotAvailabilityDto
                    {
                        StartTime = startTime.ToString(@"hh\:mm\:ss"),
                        EndTime = endTime.ToString(@"hh\:mm\:ss"),
                        IsAvailable = result.IsAvailable,
                        AvailableCount = result.AvailableCount,
                        DisplayTime = displayTime
                    });
                }

                return Ok(slots);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting date availability for {Date}", date);
                return StatusCode(500, new ErrorResponse
                {
                    Success = false,
                    Message = "An error occurred while checking availability",
                    Errors = new List<string> { ex.Message }
                });
            }
        }

        /// <summary>
        /// Lock a court booking temporarily (5 minutes)
        /// System automatically assigns first available court
        /// </summary>
        /// <param name="request">Booking details (NO courtId needed)</param>
        /// <returns>Booking details with auto-assigned court</returns>
        [HttpPost("lock")]
        [ProducesResponseType(typeof(BookingResponse), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status409Conflict)]
        public async Task<ActionResult<BookingResponse>> LockBooking(
            [FromBody] CreateBookingRequest request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                var response = await _bookingService.LockBookingAsync(request);
                return Ok(response);
            }
            catch (InvalidOperationException ex)
            {
                _logger.LogWarning(ex, "Booking lock failed");
                return Conflict(new { message = ex.Message });
            }
            catch (ArgumentException ex)
            {
                _logger.LogWarning(ex, "Invalid booking request");
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error creating booking lock");
                return StatusCode(500, new { message = "An error occurred while processing your booking" });
            }
        }

        /// <summary>
        /// Confirm a temporarily locked booking
        /// </summary>
        /// <param name="id">Booking ID</param>
        /// <returns>Confirmation details</returns>
        [HttpPut("{id}/confirm")]
        [ProducesResponseType(typeof(BookingConfirmationResponse), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<BookingConfirmationResponse>> ConfirmBooking(int id)
        {
            try
            {
                var response = await _bookingService.ConfirmBookingAsync(id);
                return Ok(response);
            }
            catch (InvalidOperationException ex)
            {
                _logger.LogWarning(ex, "Booking confirmation failed");
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error confirming booking");
                return StatusCode(500, new { message = "Error confirming booking" });
            }
        }

        /// <summary>
        /// Cancel a booking
        /// </summary>
        /// <param name="id">Booking ID</param>
        /// <returns>Success status</returns>
        [HttpDelete("{id}/cancel")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult> CancelBooking(int id)
        {
            try
            {
                var success = await _bookingService.CancelBookingAsync(id);

                if (!success)
                {
                    return NotFound(new { message = "Booking not found or cannot be cancelled" });
                }

                return Ok(new { message = "Booking cancelled successfully" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error cancelling booking");
                return StatusCode(500, new { message = "Error cancelling booking" });
            }
        }
    }
}
