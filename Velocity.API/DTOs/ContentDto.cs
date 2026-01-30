namespace Velocity.API.DTOs
{
    public class ContentDto
    {
        public int ContentId { get; set; }
        public string ContentKey { get; set; } = string.Empty;
        public string ContentValue { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty;
        public int? UpdatedBy { get; set; }
        public string? UpdatedByName { get; set; }
        public DateTime UpdatedAt { get; set; }
    }

    public class CreateContentRequest
    {
        public string ContentKey { get; set; } = string.Empty;
        public string ContentValue { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty;
    }

    public class UpdateContentRequest
    {
        public string ContentValue { get; set; } = string.Empty;
    }
}
