namespace Velocity.API.Enums
{
    /// <summary>
    /// Defines predefined content keys that admin can edit
    /// </summary>
    public enum ContentKey
    {
        // Contact Information
        CONTACT_PHONE,
        CONTACT_EMAIL,
        CONTACT_ADDRESS,
        CONTACT_MAP_LAT,
        CONTACT_MAP_LNG,
        CONTACT_MAP_EMBED_URL,

        // Pricing
        PRICING_PER_HOUR,
        PRICING_CURRENCY,

        // About Section
        ABOUT_TITLE,
        ABOUT_DESCRIPTION,
        ABOUT_MISSION,
        ABOUT_VISION,

        // Operating Hours
        OPERATING_HOURS_WEEKDAY,
        OPERATING_HOURS_WEEKEND,

        // Social Media
        SOCIAL_FACEBOOK_URL,
        SOCIAL_INSTAGRAM_URL,
        SOCIAL_TWITTER_URL,
        SOCIAL_YOUTUBE_URL,
        SOCIAL_WHATSAPP_NUMBER,
        WHATSAPP_MESSAGE_TEMPLATE,

        // Testimonials
        TESTIMONIAL_1_TEXT,
        TESTIMONIAL_1_AUTHOR,
        TESTIMONIAL_1_ROLE,
        TESTIMONIAL_2_TEXT,
        TESTIMONIAL_2_AUTHOR,
        TESTIMONIAL_2_ROLE,
        TESTIMONIAL_3_TEXT,
        TESTIMONIAL_3_AUTHOR,
        TESTIMONIAL_3_ROLE,

        // Final CTA (Call-to-Action)
        FINAL_CTA_TITLE,
        FINAL_CTA_SUBTITLE,
        FINAL_CTA_BUTTON,

        // Footer
        FOOTER_COPYRIGHT_TEXT,
        FOOTER_COMPANY_NAME,
        FOOTER_COMPANY_TAGLINE
    }

    /// <summary>
    /// Content category for grouping
    /// </summary>
    public enum ContentCategory
    {
        CONTACT,
        PRICING,
        ABOUT,
        HOURS,
        SOCIAL,
        FOOTER,
        TESTIMONIAL,
        CTA
    }

    /// <summary>
    /// Image categories for different sections of website
    /// </summary>
    public enum ImageType
    {
        HERO,              // Hero section background images
        GALLERY,           // Main gallery carousel
        LOGO,              // Company logos
        FACILITY,          // Court/facility images
        TESTIMONIAL,       // Customer testimonial photos
        ABOUT,             // About section images
        BANNER             // Promotional banners
    }
}
