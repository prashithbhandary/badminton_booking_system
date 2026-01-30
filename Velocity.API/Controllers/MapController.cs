using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Velocity.API.Controllers
{
    [ApiController]
    [Route("api/map")]
    [AllowAnonymous] // Allow public access to map search
    public class MapController : ControllerBase
    {
        private readonly IConfiguration _configuration;
        private readonly IHttpClientFactory _httpClientFactory;
        private readonly ILogger<MapController> _logger;

        public MapController(
            IConfiguration configuration,
            IHttpClientFactory httpClientFactory,
            ILogger<MapController> logger)
        {
            _configuration = configuration;
            _httpClientFactory = httpClientFactory;
            _logger = logger;
        }

        /// <summary>
        /// Proxy endpoint for MapmyIndia Place Search API
        /// </summary>
        [HttpGet("search")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<IActionResult> SearchPlaces(
            [FromQuery] string? query, 
            [FromQuery] string? refLocation = null)
        {
            _logger.LogInformation("Map search endpoint called. Query: {Query}, RefLocation: {RefLocation}", query, refLocation);
            
            try
            {
                if (string.IsNullOrWhiteSpace(query))
                {
                    _logger.LogWarning("Map search called without query parameter");
                    return BadRequest(new { error = "Query parameter is required" });
                }

                var apiKey = _configuration["MapmyIndia:ApiKey"];
                if (string.IsNullOrWhiteSpace(apiKey))
                {
                    _logger.LogError("MapmyIndia API key is not configured");
                    return StatusCode(500, new { error = "MapmyIndia API key is not configured" });
                }

                // Use default reference location (Bangalore) if not provided
                var referenceLocation = refLocation ?? "12.9716,77.5946";

                // Build MapmyIndia Place Search API URL
                // Based on MapmyIndia documentation, try the correct endpoint format
                // Option 1: Try without /json suffix
                var url = $"https://apis.mapmyindia.com/advancedmaps/v1/{apiKey}/place_search" +
                    $"?query={Uri.EscapeDataString(query)}" +
                    $"&refLocation={referenceLocation}" +
                    $"&region=IND";

                _logger.LogInformation("Proxying MapmyIndia search request: {Url}", url);
                
                // Create HttpClient with proper headers
                using var httpClient = _httpClientFactory.CreateClient();
                httpClient.DefaultRequestHeaders.Clear();
                httpClient.DefaultRequestHeaders.Add("Accept", "application/json");
                
                // MapmyIndia might require User-Agent header
                httpClient.DefaultRequestHeaders.Add("User-Agent", "VelocityBadmintonApp/1.0");
                
                httpClient.Timeout = TimeSpan.FromSeconds(30);

                var response = await httpClient.GetAsync(url);

                if (!response.IsSuccessStatusCode)
                {
                    var errorContent = await response.Content.ReadAsStringAsync();
                    _logger.LogWarning("MapmyIndia API returned error: {StatusCode}, Content: {Content}", 
                        response.StatusCode, errorContent);
                    
                    // Return error details for debugging
                    return StatusCode((int)response.StatusCode, new { 
                        error = "MapmyIndia API request failed",
                        statusCode = (int)response.StatusCode,
                        details = errorContent,
                        message = $"MapmyIndia API returned {response.StatusCode}. " +
                                 "Please check: 1) API key is valid and activated, 2) API key has search permissions, " +
                                 "3) Billing/quota is enabled, 4) API endpoint format is correct"
                    });
                }

                var content = await response.Content.ReadAsStringAsync();
                _logger.LogInformation("MapmyIndia API response received successfully");
                
                // Parse and return the JSON response directly
                var jsonResult = System.Text.Json.JsonDocument.Parse(content);
                
                return Ok(jsonResult.RootElement);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error proxying MapmyIndia search request");
                return StatusCode(500, new { error = "Internal server error while searching places", details = ex.Message });
            }
        }

        /// <summary>
        /// Proxy endpoint for MapmyIndia Reverse Geocoding API
        /// </summary>
        [HttpGet("reverse-geocode")]
        public async Task<IActionResult> ReverseGeocode([FromQuery] double lat, [FromQuery] double lng)
        {
            try
            {
                var apiKey = _configuration["MapmyIndia:ApiKey"];
                if (string.IsNullOrWhiteSpace(apiKey))
                {
                    _logger.LogError("MapmyIndia API key is not configured");
                    return StatusCode(500, new { error = "MapmyIndia API key is not configured" });
                }

                // Build MapmyIndia Reverse Geocoding API URL
                var url = $"https://apis.mapmyindia.com/advancedmaps/v1/{apiKey}/rev_geocode" +
                    $"?lat={lat}&lng={lng}";

                _logger.LogInformation("Proxying MapmyIndia reverse geocode request: {Url}", url);

                using var httpClient = _httpClientFactory.CreateClient();
                httpClient.Timeout = TimeSpan.FromSeconds(30);

                var response = await httpClient.GetAsync(url);

                if (!response.IsSuccessStatusCode)
                {
                    _logger.LogWarning("MapmyIndia API returned error: {StatusCode}", response.StatusCode);
                    return StatusCode((int)response.StatusCode, new { error = "MapmyIndia API request failed" });
                }

                var content = await response.Content.ReadAsStringAsync();
                
                // Parse and return the JSON response directly
                var jsonResult = System.Text.Json.JsonDocument.Parse(content);
                
                return Ok(jsonResult.RootElement);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error proxying MapmyIndia reverse geocode request");
                return StatusCode(500, new { error = "Internal server error while reverse geocoding" });
            }
        }
    }
}

