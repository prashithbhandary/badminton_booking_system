using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Velocity.API.Data;
using Velocity.API.Models;

namespace Velocity.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TestController : ControllerBase
    {
        private readonly VelocityDbContext _context;

        public TestController(VelocityDbContext context)
        {
            _context = context;
        }

        [HttpGet("health")]
        public IActionResult Health()
        {
            return Ok(new { status = "healthy", timestamp = DateTime.Now });
        }

        [HttpGet("courts")]
        public async Task<IActionResult> GetCourts()
        {
            var courts = await _context.Courts.ToListAsync();
            return Ok(new { count = courts.Count, courts });
        }

        [HttpGet("bookings")]
        public async Task<IActionResult> GetBookings()
        {
            var bookings = await _context.Bookings
                .Include(b => b.Court)
                .ToListAsync();
            return Ok(new { count = bookings.Count, bookings });
        }

        [HttpPost("seed-courts")]
        public async Task<IActionResult> SeedCourts()
        {
            var existingCourts = await _context.Courts.AnyAsync();
            if (existingCourts)
            {
                return BadRequest("Courts already seeded");
            }

            var courts = new[]
            {
                new Court { CourtName = "Court 1", PricePerHour = 300, IsActive = true },
                new Court { CourtName = "Court 2", PricePerHour = 300, IsActive = true },
                new Court { CourtName = "Court 3", PricePerHour = 300, IsActive = true },
                new Court { CourtName = "Court 4", PricePerHour = 300, IsActive = true },
                new Court { CourtName = "Court 5", PricePerHour = 300, IsActive = true }
            };

            _context.Courts.AddRange(courts);
            await _context.SaveChangesAsync();

            return Ok(new { message = "5 courts seeded successfully" });
        }
    }
}
