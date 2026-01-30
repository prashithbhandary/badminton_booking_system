using Microsoft.AspNetCore.Mvc;
using Velocity.API.Services.Interfaces;

namespace Velocity.API.Controllers
{
    [Route("api/content")]
    [ApiController]
    public class ContentController : ControllerBase
    {
        private readonly IContentService _contentService;

        public ContentController(IContentService contentService)
        {
            _contentService = contentService;
        }

        /// <summary>
        /// Get content by key (for frontend dynamic content)
        /// </summary>
        [HttpGet("{contentKey}")]
        [ProducesResponseType(200)]
        [ProducesResponseType(404)]
        public async Task<ActionResult> GetByKey(string contentKey)
        {
            var content = await _contentService.GetByKeyAsync(contentKey);
            if (content == null)
            {
                return NotFound(new { message = $"Content key '{contentKey}' not found" });
            }

            return Ok(content);
        }

        /// <summary>
        /// Get all content by category
        /// </summary>
        [HttpGet("category/{category}")]
        [ProducesResponseType(200)]
        public async Task<ActionResult> GetByCategory(string category)
        {
            var contents = await _contentService.GetByCategoryAsync(category);
            return Ok(contents);
        }
    }
}
