using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Velocity.API.DTOs.Admin;
using Velocity.API.Services.Interfaces;

namespace Velocity.API.Controllers
{
    [Route("api/admin/management")]
    [ApiController]
    [Authorize(Roles = "SUPER_ADMIN")] // Only SUPER_ADMIN can manage other admins
    public class AdminManagementController : ControllerBase
    {
        private readonly IAdminManagementService _adminManagementService;
        private readonly ILogger<AdminManagementController> _logger;

        public AdminManagementController(
            IAdminManagementService adminManagementService,
            ILogger<AdminManagementController> logger)
        {
            _adminManagementService = adminManagementService;
            _logger = logger;
        }

        /// <summary>
        /// Get all admins
        /// </summary>
        [HttpGet]
        [ProducesResponseType(typeof(List<AdminDto>), 200)]
        public async Task<ActionResult<List<AdminDto>>> GetAllAdmins()
        {
            var admins = await _adminManagementService.GetAllAdminsAsync();
            return Ok(admins);
        }

        /// <summary>
        /// Get admin by ID
        /// </summary>
        [HttpGet("{id}")]
        [ProducesResponseType(typeof(AdminDto), 200)]
        [ProducesResponseType(404)]
        public async Task<ActionResult<AdminDto>> GetAdminById(int id)
        {
            var admin = await _adminManagementService.GetAdminByIdAsync(id);
            
            if (admin == null)
            {
                return NotFound(new { message = "Admin not found" });
            }

            return Ok(admin);
        }

        /// <summary>
        /// Create new admin (SUPER_ADMIN only)
        /// </summary>
        [HttpPost]
        [ProducesResponseType(typeof(AdminDto), 201)]
        [ProducesResponseType(400)]
        public async Task<ActionResult<AdminDto>> CreateAdmin([FromBody] CreateAdminRequest request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                var admin = await _adminManagementService.CreateAdminAsync(request);
                return CreatedAtAction(nameof(GetAdminById), new { id = admin.AdminId }, admin);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        /// <summary>
        /// Update admin details
        /// </summary>
        [HttpPut("{id}")]
        [ProducesResponseType(typeof(AdminDto), 200)]
        [ProducesResponseType(404)]
        [ProducesResponseType(400)]
        public async Task<ActionResult<AdminDto>> UpdateAdmin(int id, [FromBody] UpdateAdminRequest request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                var admin = await _adminManagementService.UpdateAdminAsync(id, request);
                return Ok(admin);
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        /// <summary>
        /// Change admin password
        /// </summary>
        [HttpPost("{id}/change-password")]
        [ProducesResponseType(200)]
        [ProducesResponseType(404)]
        [ProducesResponseType(400)]
        public async Task<ActionResult> ChangePassword(int id, [FromBody] ChangePasswordRequest request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                await _adminManagementService.ChangePasswordAsync(id, request.NewPassword);
                return Ok(new { message = "Password changed successfully" });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        /// <summary>
        /// Deactivate admin (soft delete)
        /// </summary>
        [HttpPost("{id}/deactivate")]
        [ProducesResponseType(200)]
        [ProducesResponseType(404)]
        public async Task<ActionResult> DeactivateAdmin(int id)
        {
            try
            {
                await _adminManagementService.DeactivateAdminAsync(id);
                return Ok(new { message = "Admin deactivated successfully" });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        /// <summary>
        /// Activate admin
        /// </summary>
        [HttpPost("{id}/activate")]
        [ProducesResponseType(200)]
        [ProducesResponseType(404)]
        public async Task<ActionResult> ActivateAdmin(int id)
        {
            try
            {
                await _adminManagementService.ActivateAdminAsync(id);
                return Ok(new { message = "Admin activated successfully" });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        /// <summary>
        /// Delete admin permanently (SUPER_ADMIN only)
        /// </summary>
        [HttpDelete("{id}")]
        [ProducesResponseType(200)]
        [ProducesResponseType(404)]
        [ProducesResponseType(400)]
        public async Task<ActionResult> DeleteAdmin(int id)
        {
            try
            {
                // Prevent deleting yourself
                var currentAdminId = GetCurrentAdminId();
                if (currentAdminId == id)
                {
                    return BadRequest(new { message = "Cannot delete your own account" });
                }

                await _adminManagementService.DeleteAdminAsync(id);
                return Ok(new { message = "Admin deleted successfully" });
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(new { message = ex.Message });
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        private int GetCurrentAdminId()
        {
            var adminIdClaim = User.FindFirst("AdminId");
            return adminIdClaim != null ? int.Parse(adminIdClaim.Value) : 0;
        }
    }
}

