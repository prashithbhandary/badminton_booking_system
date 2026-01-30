using Microsoft.AspNetCore.Mvc;
using Velocity.API.Services.Interfaces;

namespace Velocity.API.Controllers
{
    [Route("api/gallery")]
    [ApiController]
    public class GalleryController : ControllerBase
    {
        private readonly IGalleryService _galleryService;

        public GalleryController(IGalleryService galleryService)
        {
            _galleryService = galleryService;
        }

        /// <summary>
        /// Get images by type (HERO, GALLERY, LOGO, etc.)
        /// </summary>
        [HttpGet("type/{imageType}")]
        [ProducesResponseType(200)]
        public async Task<ActionResult> GetByType(string imageType)
        {
            var images = await _galleryService.GetByTypeAsync(imageType, activeOnly: true);
            return Ok(images);
        }

        /// <summary>
        /// Get all active gallery images
        /// </summary>
        [HttpGet("active")]
        [ProducesResponseType(200)]
        public async Task<ActionResult> GetActive()
        {
            var images = await _galleryService.GetByTypeAsync("GALLERY", activeOnly: true);
            return Ok(images);
        }
    }

}
