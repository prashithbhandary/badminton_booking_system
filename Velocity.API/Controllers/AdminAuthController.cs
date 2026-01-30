using Microsoft.AspNetCore.Mvc;
using Velocity.API.DTOs.Auth;
using Velocity.API.Services.Interfaces;

namespace Velocity.API.Controllers
{
    [Route("api/admin/auth")]
    [ApiController]
    public class AdminAuthController : ControllerBase
    {
        private readonly IAuthService _authService;

        public AdminAuthController(IAuthService authService)
        {
            _authService = authService;
        }

        /// <summary>
        /// Admin login endpoint
        /// </summary>
        /// <param name="request">Username and password</param>
        /// <returns>JWT token and admin details</returns>
        [HttpPost("login")]
        [ProducesResponseType(typeof(LoginResponse), 200)]
        [ProducesResponseType(400)]
        public async Task<ActionResult<LoginResponse>> Login([FromBody] LoginRequest request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(new LoginResponse
                {
                    Success = false,
                    Message = "Invalid request data"
                });
            }

            var response = await _authService.LoginAsync(request);

            if (!response.Success)
            {
                return Unauthorized(response);
            }

            return Ok(response);
        }

        /// <summary>
        /// Refresh access token using refresh token
        /// </summary>
        [HttpPost("refresh")]
        [ProducesResponseType(typeof(LoginResponse), 200)]
        [ProducesResponseType(400)]
        public async Task<ActionResult<LoginResponse>> RefreshToken([FromBody] RefreshTokenRequest request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(new LoginResponse
                {
                    Success = false,
                    Message = "Invalid request data"
                });
            }

            var response = await _authService.RefreshTokenAsync(request.RefreshToken);

            if (!response.Success)
            {
                return BadRequest(response);
            }

            return Ok(response);
        }

        /// <summary>
        /// Logout and revoke token
        /// </summary>
        [HttpPost("logout")]
        [ProducesResponseType(200)]
        public async Task<ActionResult> Logout()
        {
            // Get token from Authorization header
            var token = Request.Headers["Authorization"].ToString().Replace("Bearer ", "");
            
            if (!string.IsNullOrEmpty(token))
            {
                await _authService.RevokeTokenAsync(token, "User logout");
            }

            return Ok(new { message = "Logged out successfully" });
        }

        /// <summary>
        /// Verify if token is still valid
        /// </summary>
        [HttpGet("verify")]
        [ProducesResponseType(200)]
        [ProducesResponseType(401)]
        public async Task<ActionResult> VerifyToken()
        {
            // Get token from Authorization header
            var token = Request.Headers["Authorization"].ToString().Replace("Bearer ", "");
            
            if (string.IsNullOrEmpty(token))
            {
                return Unauthorized(new { valid = false, message = "No token provided" });
            }

            // Check if token is blacklisted
            var isBlacklisted = await _authService.IsTokenBlacklistedAsync(token);
            if (isBlacklisted)
            {
                return Unauthorized(new { valid = false, message = "Token has been revoked" });
            }

            // If request reaches here with [Authorize] attribute, token is valid
            return Ok(new { valid = true, message = "Token is valid" });
        }
    }
}
