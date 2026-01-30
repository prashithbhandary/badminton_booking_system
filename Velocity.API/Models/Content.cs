using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Velocity.API.Enums;

namespace Velocity.API.Models
{
    [Table("Content")]
    public class Content
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int ContentId { get; set; }

        /// <summary>
        /// Enum-backed content key (stored as string in DB)
        /// </summary>
        [Required]
        [MaxLength(100)]
        [Column(TypeName = "nvarchar(100)")]
        public string ContentKey { get; set; } = string.Empty;

        /// <summary>
        /// Helper property to work with enum in code
        /// </summary>
        [NotMapped]
        public ContentKey ContentKeyEnum
        {
            get => Enum.TryParse<ContentKey>(ContentKey, out var result) ? result : Enums.ContentKey.CONTACT_PHONE;
            set => ContentKey = value.ToString();
        }

        [Required]
        public string ContentValue { get; set; } = string.Empty;

        [Required]
        [MaxLength(50)]
        [Column(TypeName = "nvarchar(50)")]
        public string Category { get; set; } = string.Empty;

        /// <summary>
        /// Helper property to work with category enum
        /// </summary>
        [NotMapped]
        public ContentCategory CategoryEnum
        {
            get => Enum.TryParse<ContentCategory>(Category, out var result) ? result : ContentCategory.CONTACT;
            set => Category = value.ToString();
        }

        /// <summary>
        /// Admin who last updated this content
        /// </summary>
        public int? UpdatedBy { get; set; }

        public DateTime UpdatedAt { get; set; } = DateTime.Now;

        // Navigation property
        [ForeignKey("UpdatedBy")]
        public Admin? Admin { get; set; }
    }
}
