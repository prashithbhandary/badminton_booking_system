namespace Velocity.API.DTOs
{
    public class GalleryImageDto
    {
        public int ImageId { get; set; }
        public string ImageBase64 { get; set; } = string.Empty;
        public string ContentType { get; set; } = "image/jpeg";
        public string ImageType { get; set; } = string.Empty;
        public string? Title { get; set; }
        public string? Description { get; set; }
        public string? AltText { get; set; } // For SEO and accessibility
        public int DisplayOrder { get; set; }
        public bool IsActive { get; set; }
        public int? UploadedBy { get; set; }
        public string? UploadedByName { get; set; }
        public DateTime UploadedAt { get; set; }
        // Computed property for easy frontend usage
        public string ImageUrl { get; set; } = string.Empty; // Will be set as data URL or endpoint URL
    }

    public class UploadImageRequest
    {
        public string ImageType { get; set; } = "GALLERY";
        public string? Title { get; set; }
        public string? Description { get; set; }
        public string? AltText { get; set; }
        public int DisplayOrder { get; set; } = 0;
        public bool IsActive { get; set; } = true;
    }

    public class UpdateImageRequest
    {
        public string? Title { get; set; }
        public string? Description { get; set; }
        public string? AltText { get; set; }
        public int DisplayOrder { get; set; }
        public bool IsActive { get; set; }
    }

    public class UpdateOrderRequest
    {
        public int DisplayOrder { get; set; }
    }
}
