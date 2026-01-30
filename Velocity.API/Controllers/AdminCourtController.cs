using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Velocity.API.Data;
using Velocity.API.DTOs.Court;
using Velocity.API.Models;

namespace Velocity.API.Controllers
{
    [Route("api/admin/courts")]
    [ApiController]
    [Authorize] // Requires admin authentication
    public class AdminCourtController : ControllerBase
    {
        private readonly VelocityDbContext _context;
        private readonly ILogger<AdminCourtController> _logger;

        public AdminCourtController(VelocityDbContext context, ILogger<AdminCourtController> logger)
        {
            _context = context;
            _logger = logger;
        }

        /// <summary>
        /// Get all courts (admin view - includes inactive courts)
        /// </summary>
        [HttpGet]
        [ProducesResponseType(typeof(IEnumerable<CourtDto>), StatusCodes.Status200OK)]
        public async Task<ActionResult<IEnumerable<CourtDto>>> GetAllCourts()
        {
            var courts = await _context.Courts
                .Select(c => new CourtDto
                {
                    CourtId = c.CourtId,
                    CourtName = c.CourtName,
                    PricePerHour = c.PricePerHour,
                    IsActive = c.IsActive
                })
                .OrderBy(c => c.CourtName)
                .ToListAsync();

            return Ok(courts);
        }

        /// <summary>
        /// Get a specific court by ID
        /// </summary>
        [HttpGet("{id}")]
        [ProducesResponseType(typeof(CourtDto), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<CourtDto>> GetCourtById(int id)
        {
            var court = await _context.Courts.FindAsync(id);

            if (court == null)
            {
                return NotFound(new { message = $"Court with ID {id} not found" });
            }

            var courtDto = new CourtDto
            {
                CourtId = court.CourtId,
                CourtName = court.CourtName,
                PricePerHour = court.PricePerHour,
                IsActive = court.IsActive
            };

            return Ok(courtDto);
        }

        /// <summary>
        /// Create a new court
        /// </summary>
        [HttpPost]
        [ProducesResponseType(typeof(CourtDto), StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status409Conflict)]
        public async Task<ActionResult<CourtDto>> CreateCourt([FromBody] CreateCourtRequest request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Check if court name already exists
            var existingCourt = await _context.Courts
                .FirstOrDefaultAsync(c => c.CourtName.ToLower() == request.CourtName.ToLower());

            if (existingCourt != null)
            {
                return Conflict(new { message = $"A court with name '{request.CourtName}' already exists" });
            }

            var court = new Court
            {
                CourtName = request.CourtName,
                PricePerHour = request.PricePerHour,
                IsActive = request.IsActive
            };

            _context.Courts.Add(court);
            await _context.SaveChangesAsync();

            _logger.LogInformation("Court created: {CourtName} (ID: {CourtId})", court.CourtName, court.CourtId);

            var courtDto = new CourtDto
            {
                CourtId = court.CourtId,
                CourtName = court.CourtName,
                PricePerHour = court.PricePerHour,
                IsActive = court.IsActive
            };

            return CreatedAtAction(nameof(GetCourtById), new { id = court.CourtId }, courtDto);
        }

        /// <summary>
        /// Update an existing court
        /// </summary>
        [HttpPut("{id}")]
        [ProducesResponseType(typeof(CourtDto), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status409Conflict)]
        public async Task<ActionResult<CourtDto>> UpdateCourt(int id, [FromBody] UpdateCourtRequest request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var court = await _context.Courts.FindAsync(id);

            if (court == null)
            {
                return NotFound(new { message = $"Court with ID {id} not found" });
            }

            // If updating name, check if new name already exists
            if (!string.IsNullOrEmpty(request.CourtName) && request.CourtName != court.CourtName)
            {
                var existingCourt = await _context.Courts
                    .FirstOrDefaultAsync(c => c.CourtName.ToLower() == request.CourtName.ToLower() && c.CourtId != id);

                if (existingCourt != null)
                {
                    return Conflict(new { message = $"A court with name '{request.CourtName}' already exists" });
                }

                court.CourtName = request.CourtName;
            }

            if (request.PricePerHour.HasValue)
            {
                court.PricePerHour = request.PricePerHour.Value;
            }

            if (request.IsActive.HasValue)
            {
                court.IsActive = request.IsActive.Value;
            }

            await _context.SaveChangesAsync();

            _logger.LogInformation("Court updated: {CourtName} (ID: {CourtId})", court.CourtName, court.CourtId);

            var courtDto = new CourtDto
            {
                CourtId = court.CourtId,
                CourtName = court.CourtName,
                PricePerHour = court.PricePerHour,
                IsActive = court.IsActive
            };

            return Ok(courtDto);
        }

        /// <summary>
        /// Toggle court active status
        /// </summary>
        [HttpPost("{id}/toggle-status")]
        [ProducesResponseType(typeof(CourtDto), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<CourtDto>> ToggleCourtStatus(int id)
        {
            var court = await _context.Courts.FindAsync(id);

            if (court == null)
            {
                return NotFound(new { message = $"Court with ID {id} not found" });
            }

            court.IsActive = !court.IsActive;
            await _context.SaveChangesAsync();

            _logger.LogInformation("Court status toggled: {CourtName} (ID: {CourtId}) - IsActive: {IsActive}", 
                court.CourtName, court.CourtId, court.IsActive);

            var courtDto = new CourtDto
            {
                CourtId = court.CourtId,
                CourtName = court.CourtName,
                PricePerHour = court.PricePerHour,
                IsActive = court.IsActive
            };

            return Ok(courtDto);
        }

        /// <summary>
        /// Delete a court (soft delete by setting IsActive = false recommended, but this is hard delete)
        /// </summary>
        [HttpDelete("{id}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status409Conflict)]
        public async Task<ActionResult> DeleteCourt(int id)
        {
            var court = await _context.Courts
                .Include(c => c.Bookings)
                .FirstOrDefaultAsync(c => c.CourtId == id);

            if (court == null)
            {
                return NotFound(new { message = $"Court with ID {id} not found" });
            }

            // Check if court has any bookings
            if (court.Bookings.Any())
            {
                return Conflict(new 
                { 
                    message = "Cannot delete court with existing bookings. Consider deactivating it instead.",
                    bookingCount = court.Bookings.Count
                });
            }

            _context.Courts.Remove(court);
            await _context.SaveChangesAsync();

            _logger.LogInformation("Court deleted: {CourtName} (ID: {CourtId})", court.CourtName, court.CourtId);

            return Ok(new { message = "Court deleted successfully" });
        }
    }
}

