namespace Velocity.API.DTOs
{
    /// <summary>
    /// Standardized error response DTO
    /// Provides consistent error structure across all API endpoints
    /// </summary>
    public class ErrorResponse
    {
        /// <summary>
        /// Indicates if the operation was successful (always false for error responses)
        /// </summary>
        public bool Success { get; set; } = false;

        /// <summary>
        /// Main error message
        /// </summary>
        public string Message { get; set; } = string.Empty;

        /// <summary>
        /// Additional error details (stack trace in development, null in production)
        /// </summary>
        public string? Details { get; set; }

        /// <summary>
        /// HTTP status code
        /// </summary>
        public int StatusCode { get; set; }

        /// <summary>
        /// List of validation errors (used for model validation failures)
        /// </summary>
        public List<string>? Errors { get; set; }

        /// <summary>
        /// Timestamp when the error occurred
        /// </summary>
        public DateTime Timestamp { get; set; } = DateTime.Now;

        /// <summary>
        /// Default constructor
        /// </summary>
        public ErrorResponse()
        {
        }

        /// <summary>
        /// Constructor with message
        /// </summary>
        public ErrorResponse(string message, int statusCode = 400)
        {
            Success = false;
            Message = message;
            StatusCode = statusCode;
        }

        /// <summary>
        /// Constructor with message and details
        /// </summary>
        public ErrorResponse(string message, string? details, int statusCode = 400)
        {
            Success = false;
            Message = message;
            Details = details;
            StatusCode = statusCode;
        }

        /// <summary>
        /// Constructor with message and validation errors
        /// </summary>
        public ErrorResponse(string message, List<string> errors, int statusCode = 400)
        {
            Success = false;
            Message = message;
            Errors = errors;
            StatusCode = statusCode;
        }

        /// <summary>
        /// Constructor with all parameters
        /// </summary>
        public ErrorResponse(string message, string? details, List<string>? errors, int statusCode = 400)
        {
            Success = false;
            Message = message;
            Details = details;
            Errors = errors;
            StatusCode = statusCode;
        }
    }
}
