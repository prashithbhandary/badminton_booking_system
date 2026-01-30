using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using Velocity.API.DTOs;
using Velocity.API.Services.Interfaces;

namespace Velocity.API.Controllers
{
    [Route("api/admin/content")]
    [ApiController]
    [Authorize] // ✅ Requires JWT token
    public class AdminContentController : ControllerBase
    {
        private readonly IContentService _contentService;

        public AdminContentController(IContentService contentService)
        {
            _contentService = contentService;
        }

        /// <summary>
        /// Get all content (Admin)
        /// </summary>
        [HttpGet]
        [ProducesResponseType(200)]
        public async Task<ActionResult> GetAll()
        {
            var contents = await _contentService.GetAllAsync();
            return Ok(contents);
        }

        /// <summary>
        /// Get available content keys (enum values)
        /// </summary>
        [HttpGet("available-keys")]
        [ProducesResponseType(200)]
        public async Task<ActionResult> GetAvailableKeys()
        {
            var keys = await _contentService.GetAvailableKeysAsync();
            return Ok(keys);
        }

        /// <summary>
        /// Get content by category (Admin)
        /// </summary>
        [HttpGet("category/{category}")]
        [ProducesResponseType(200)]
        public async Task<ActionResult> GetByCategory(string category)
        {
            var contents = await _contentService.GetByCategoryAsync(category);
            return Ok(contents);
        }

        /// <summary>
        /// Get content by ID (Admin)
        /// </summary>
        [HttpGet("{id}")]
        [ProducesResponseType(200)]
        [ProducesResponseType(404)]
        public async Task<ActionResult> GetById(int id)
        {
            var content = await _contentService.GetByIdAsync(id);
            if (content == null)
            {
                return NotFound(new { message = $"Content with ID {id} not found" });
            }

            return Ok(content);
        }

        /// <summary>
        /// Create new content (Admin)
        /// </summary>
        [HttpPost]
        [ProducesResponseType(201)]
        [ProducesResponseType(400)]
        public async Task<ActionResult> Create([FromBody] CreateContentRequest request)
        {
            try
            {
                var adminId = GetAdminId();
                var content = await _contentService.CreateAsync(request, adminId);
                return CreatedAtAction(nameof(GetById), new { id = content.ContentId }, content);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        /// <summary>
        /// Update content (Admin)
        /// </summary>
        [HttpPut("{id}")]
        [ProducesResponseType(200)]
        [ProducesResponseType(404)]
        public async Task<ActionResult> Update(int id, [FromBody] UpdateContentRequest request)
        {
            try
            {
                var adminId = GetAdminId();
                var content = await _contentService.UpdateAsync(id, request, adminId);
                return Ok(content);
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        /// <summary>
        /// Create or update content (Upsert based on ContentKey)
        /// </summary>
        [HttpPost("upsert")]
        [ProducesResponseType(200)]
        [ProducesResponseType(400)]
        public async Task<ActionResult> CreateOrUpdate([FromBody] CreateContentRequest request)
        {
            try
            {
                // DEBUG: Print all claims
                Console.WriteLine("=== JWT CLAIMS ===");
                foreach (var claim in User.Claims)
                {
                    Console.WriteLine($"{claim.Type} = {claim.Value}");
                }
                Console.WriteLine("==================");

                var adminId = GetAdminId();
                var content = await _contentService.CreateOrUpdateAsync(request, adminId);
                return Ok(content);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        /// <summary>
        /// Delete content (Admin)
        /// </summary>
        [HttpDelete("{id}")]
        [ProducesResponseType(204)]
        [ProducesResponseType(404)]
        public async Task<ActionResult> Delete(int id)
        {
            var deleted = await _contentService.DeleteAsync(id);
            if (!deleted)
            {
                return NotFound(new { message = $"Content with ID {id} not found" });
            }

            return NoContent();
        }

        // Helper method to extract admin ID from JWT token
        private int GetAdminId()
        {
            var adminIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (string.IsNullOrEmpty(adminIdClaim))
            {
                throw new UnauthorizedAccessException("Admin ID not found in token");
            }

            if (!int.TryParse(adminIdClaim, out int adminId))
            {
                // Log the actual claim value for debugging
                throw new InvalidOperationException($"Invalid Admin ID format in token: '{adminIdClaim}'");
            }

            return adminId;
        }
    }
}
