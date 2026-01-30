using Razorpay.Api;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Velocity.API.Enums;

namespace Velocity.API.Models
{
    [Table("GalleryImages")]
    public class GalleryImage
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int ImageId { get; set; }

        [Required]
        public byte[] ImageData { get; set; }

        /// <summary>
        /// Content type of the image (e.g., "image/jpeg", "image/png")
        /// </summary>
        [Required]
        [MaxLength(100)]
        public string ContentType { get; set; } = "image/jpeg";

        /// <summary>
        /// Image type (HERO, GALLERY, LOGO, etc.)
        /// </summary>
        [Required]
        [MaxLength(50)]
        [Column(TypeName = "nvarchar(50)")]
        public string ImageType { get; set; } = "GALLERY";

        /// <summary>
        /// Helper property to work with enum
        /// </summary>
        [NotMapped]
        public ImageType ImageTypeEnum
        {
            get => Enum.TryParse<ImageType>(ImageType, out var result) ? result : Enums.ImageType.GALLERY;
            set => ImageType = value.ToString();
        }

        [MaxLength(200)]
        public string? Title { get; set; }

        [MaxLength(500)]
        public string? Description { get; set; }

        /// <summary>
        /// Alt text for image (for SEO and accessibility)
        /// </summary>
        [MaxLength(200)]
        public string? AltText { get; set; }

        /// <summary>
        /// Display order within the same ImageType
        /// Lower number = shows first
        /// </summary>
        public int DisplayOrder { get; set; } = 0;

        public bool IsActive { get; set; } = true;

        /// <summary>
        /// Admin who uploaded this image
        /// </summary>
        public int? UploadedBy { get; set; }

        public DateTime UploadedAt { get; set; } = DateTime.Now;

        // Navigation property
        [ForeignKey("UploadedBy")]
        public Admin? Admin { get; set; }
    }
}
