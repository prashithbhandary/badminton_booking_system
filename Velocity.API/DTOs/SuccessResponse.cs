namespace Velocity.API.DTOs
{
    /// <summary>
    /// Standardized success response DTO
    /// Provides consistent success structure across all API endpoints
    /// </summary>
    public class SuccessResponse
    {
        /// <summary>
        /// Indicates if the operation was successful (always true for success responses)
        /// </summary>
        public bool Success { get; set; } = true;

        /// <summary>
        /// Success message
        /// </summary>
        public string Message { get; set; } = string.Empty;

        /// <summary>
        /// Additional data returned with the response
        /// </summary>
        public object? Data { get; set; }

        /// <summary>
        /// Timestamp when the response was generated
        /// </summary>
        public DateTime Timestamp { get; set; } = DateTime.Now;

        /// <summary>
        /// Default constructor
        /// </summary>
        public SuccessResponse()
        {
        }

        /// <summary>
        /// Constructor with message
        /// </summary>
        public SuccessResponse(string message)
        {
            Success = true;
            Message = message;
        }

        /// <summary>
        /// Constructor with message and data
        /// </summary>
        public SuccessResponse(string message, object? data)
        {
            Success = true;
            Message = message;
            Data = data;
        }
    }
}
