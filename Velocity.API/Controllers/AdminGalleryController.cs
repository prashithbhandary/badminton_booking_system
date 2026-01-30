using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using Velocity.API.DTOs;
using Velocity.API.Services.Interfaces;

namespace Velocity.API.Controllers
{
    [Route("api/admin/gallery")]
    [ApiController]
    [Authorize]
    public class AdminGalleryController : ControllerBase
    {
        private readonly IGalleryService _galleryService;

        public AdminGalleryController(IGalleryService galleryService)
        {
            _galleryService = galleryService;
        }

        /// <summary>
        /// Get all gallery images (Admin)
        /// </summary>
        [HttpGet]
        [ProducesResponseType(200)]
        public async Task<ActionResult> GetAll()
        {
            var images = await _galleryService.GetAllAsync();
            return Ok(images);
        }

        /// <summary>
        /// Get available image types (enum values)
        /// </summary>
        [HttpGet("available-types")]
        [ProducesResponseType(200)]
        public async Task<ActionResult> GetAvailableTypes()
        {
            var types = await _galleryService.GetAvailableImageTypesAsync();
            return Ok(types);
        }

        /// <summary>
        /// Get image by ID (Admin)
        /// </summary>
        [HttpGet("{id}")]
        [ProducesResponseType(200)]
        [ProducesResponseType(404)]
        public async Task<ActionResult> GetById(int id)
        {
            var image = await _galleryService.GetByIdAsync(id);
            if (image == null)
            {
                return NotFound(new { message = $"Image with ID {id} not found" });
            }

            return Ok(image);
        }

        /// <summary>
        /// Upload single image (Admin)
        /// </summary>
        [HttpPost("upload")]
        [ProducesResponseType(201)]
        [ProducesResponseType(400)]
        public async Task<ActionResult> UploadImage([FromForm] IFormFile file,
    [FromForm] string imageType,
    [FromForm] string? title = null,
    [FromForm] string? description = null,
    [FromForm] string? altText = null,
    [FromForm] int displayOrder = 0,
    [FromForm] bool isActive = true)
        {
            try
            {
                // Map altText to description if description is not provided
                if (string.IsNullOrEmpty(description) && !string.IsNullOrEmpty(altText))
                {
                    description = altText;
                }
                
                // Use altText as title if title is not provided
                if (string.IsNullOrEmpty(title) && !string.IsNullOrEmpty(altText))
                {
                    title = altText;
                }

                var request = new UploadImageRequest
                {
                    ImageType = imageType,
                    Title = title,
                    Description = description,
                    AltText = altText ?? description ?? title,
                    DisplayOrder = displayOrder,
                    IsActive = isActive
                };

                var adminId = GetAdminId();
                var image = await _galleryService.UploadImageAsync(file, request, adminId);
                return CreatedAtAction(nameof(GetById), new { id = image.ImageId }, image);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Internal server error", details = ex.Message });
            }
        }

        /// <summary>
        /// Upload multiple images (Admin)
        /// </summary>
        [HttpPost("upload-multiple")]
        [ProducesResponseType(201)]
        [ProducesResponseType(400)]
        public async Task<ActionResult> UploadMultipleImages([FromForm] List<IFormFile> files,
    [FromForm] string imageType,
    [FromForm] string? title = null,
    [FromForm] string? description = null,
    [FromForm] int displayOrder = 0,
    [FromForm] bool isActive = true)
        {
            try
            {
                var request = new UploadImageRequest
                {
                    ImageType = imageType,
                    Title = title,
                    Description = description,
                    DisplayOrder = displayOrder,
                    IsActive = isActive
                };

                var adminId = GetAdminId();
                var images = await _galleryService.UploadMultipleImagesAsync(files, request, adminId);
                return Ok(new { message = $"{images.Count} images uploaded successfully", images });
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        /// <summary>
        /// Update image metadata (Admin)
        /// </summary>
        [HttpPut("{id}")]
        [ProducesResponseType(200)]
        [ProducesResponseType(404)]
        public async Task<ActionResult> Update(int id, [FromBody] UpdateImageRequest request)
        {
            try
            {
                var image = await _galleryService.UpdateAsync(id, request);
                return Ok(image);
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        /// <summary>
        /// Update display order (Admin)
        /// </summary>
        [HttpPatch("{id}/order")]
        [ProducesResponseType(200)]
        [ProducesResponseType(404)]
        public async Task<ActionResult> UpdateOrder(int id, [FromBody] UpdateOrderRequest request)
        {
            var updated = await _galleryService.UpdateDisplayOrderAsync(id, request.DisplayOrder);
            if (!updated)
            {
                return NotFound(new { message = $"Image with ID {id} not found" });
            }

            return Ok(new { message = "Display order updated successfully" });
        }

        /// <summary>
        /// Toggle image active status (Admin)
        /// </summary>
        [HttpPatch("{id}/toggle-status")]
        [ProducesResponseType(200)]
        [ProducesResponseType(404)]
        public async Task<ActionResult> ToggleStatus(int id)
        {
            try
            {
                var image = await _galleryService.ToggleStatusAsync(id);
                return Ok(image);
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        /// <summary>
        /// Delete image (Admin)
        /// </summary>
        [HttpDelete("{id}")]
        [ProducesResponseType(204)]
        [ProducesResponseType(404)]
        public async Task<ActionResult> Delete(int id)
        {
            var deleted = await _galleryService.DeleteAsync(id);
            if (!deleted)
            {
                return NotFound(new { message = $"Image with ID {id} not found" });
            }

            return NoContent();
        }

        private int GetAdminId()
        {
            var adminIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            return int.Parse(adminIdClaim ?? "0");
        }

        /// <summary>
        /// Get raw image data by ID (returns image file directly)
        /// </summary>
        [HttpGet("{id}/image")]
        [AllowAnonymous] // Allow public access to view images
        [ProducesResponseType(typeof(FileContentResult), 200)]
        [ProducesResponseType(404)]
        public async Task<IActionResult> GetImageFile(int id)
        {
            try
            {
                var image = await _galleryService.GetByIdAsync(id);

                if (image == null)
                {
                    return NotFound(new { message = $"Image with ID {id} not found" });
                }

                // Convert Base64 back to byte array
                var imageBytes = Convert.FromBase64String(image.ImageBase64);

                // Return as file
                return File(imageBytes, image.ContentType ?? "image/jpeg");
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }
    }
}
