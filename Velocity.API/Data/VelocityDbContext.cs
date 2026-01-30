using Microsoft.EntityFrameworkCore;
using Velocity.API.Models;

namespace Velocity.API.Data
{
    public class VelocityDbContext : DbContext
    {
        public VelocityDbContext(DbContextOptions<VelocityDbContext> options) : base(options)
        {
        }

        // DbSet properties - represent tables
        public DbSet<Court> Courts { get; set; }
        public DbSet<Booking> Bookings { get; set; }
        public DbSet<Customer> Customers { get; set; }

        // 🆕 NEW - Admin Module
        public DbSet<Admin> Admins { get; set; }
        public DbSet<Content> Contents { get; set; }
        public DbSet<GalleryImage> GalleryImages { get; set; }
        public DbSet<RefreshToken> RefreshTokens { get; set; }
        public DbSet<TokenBlacklist> TokenBlacklist { get; set; }


        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Court entity configuration
            modelBuilder.Entity<Court>(entity =>
            {
                entity.ToTable("Courts");

                entity.HasKey(e => e.CourtId);

                entity.Property(e => e.CourtName)
                    .IsRequired()
                    .HasMaxLength(50);

                entity.Property(e => e.PricePerHour)
                    .IsRequired()
                    .HasColumnType("decimal(10,2)")
                    .HasDefaultValue(300.00m);

                entity.Property(e => e.IsActive)
                    .IsRequired()
                    .HasDefaultValue(true);

                // One-to-many relationship
                entity.HasMany(c => c.Bookings)
                    .WithOne(b => b.Court)
                    .HasForeignKey(b => b.CourtId)
                    .OnDelete(DeleteBehavior.Restrict); // Prevent accidental deletion
            });

            // Booking entity configuration
            modelBuilder.Entity<Booking>(entity =>
            {
                entity.ToTable("Bookings");

                entity.HasKey(e => e.BookingId);

                entity.Property(e => e.BookingDate)
                    .IsRequired()
                    .HasColumnType("date");

                entity.Property(e => e.StartTime)
                    .IsRequired()
                    .HasColumnType("time");

                entity.Property(e => e.EndTime)
                    .IsRequired()
                    .HasColumnType("time");

                entity.Property(e => e.CustomerPhone)
                    .IsRequired()
                    .HasMaxLength(15);

                entity.Property(e => e.CustomerEmail)
                    .IsRequired()
                    .HasMaxLength(100);

                entity.Property(e => e.TotalPrice)
                    .IsRequired()
                    .HasColumnType("decimal(10,2)");

                entity.Property(e => e.BookingStatus)
                    .IsRequired()
                    .HasConversion<string>() // Store enum as string
                    .HasMaxLength(20)
                    .HasDefaultValue(BookingStatus.TEMP_LOCKED);

                entity.Property(e => e.PaymentStatus)
                    .IsRequired()
                    .HasConversion<string>()
                    .HasMaxLength(20)
                    .HasDefaultValue(PaymentStatus.PENDING);

                entity.Property(e => e.CreatedAt)
                    .IsRequired()
                    .HasDefaultValueSql("GETDATE()"); // For SQL Server

                entity.Property(e => e.Version)
                    .IsRequired()
                    .HasDefaultValue(0)
                    .IsConcurrencyToken(); // For optimistic locking

                // Indexes for performance
                entity.HasIndex(e => new { e.CourtId, e.BookingDate, e.StartTime, e.EndTime })
                    .HasDatabaseName("IX_Court_Date_Time");

                entity.HasIndex(e => e.LockExpiryTime)
                    .HasDatabaseName("IX_LockExpiry");

                entity.HasIndex(e => e.CustomerPhone)
                    .HasDatabaseName("IX_CustomerPhone");

                entity.HasIndex(e => new { e.BookingDate, e.BookingStatus })
                    .HasDatabaseName("IX_Date_Status");

                // Unique constraint - prevent duplicate bookings
                entity.HasIndex(e => new { e.CourtId, e.BookingDate, e.StartTime, e.BookingStatus })
                    .IsUnique()
                    .HasDatabaseName("UQ_Court_DateTime_Status")
                    .HasFilter("[BookingStatus] IN ('TEMP_LOCKED', 'CONFIRMED')");
            });

            // Customer entity configuration
            modelBuilder.Entity<Customer>(entity =>
            {
                entity.ToTable("Customers");

                entity.HasKey(e => e.CustomerId);

                entity.Property(e => e.Phone)
                    .IsRequired()
                    .HasMaxLength(15);

                entity.Property(e => e.Email)
                    .IsRequired()
                    .HasMaxLength(100);

                entity.Property(e => e.TotalBookings)
                    .HasDefaultValue(0);

                entity.Property(e => e.CreatedAt)
                    .IsRequired()
                    .HasDefaultValueSql("GETDATE()");

                // Unique constraints
                entity.HasIndex(e => e.Phone)
                    .IsUnique()
                    .HasDatabaseName("UQ_Phone");

                entity.HasIndex(e => e.Email)
                    .IsUnique()
                    .HasDatabaseName("UQ_Email");

                // One-to-many relationship with bookings
                entity.HasMany(c => c.Bookings)
                    .WithOne(b => b.Customer)
                    .HasForeignKey(b => b.CustomerId)
                    .OnDelete(DeleteBehavior.SetNull); // Keep bookings if customer deleted
            });

            // 🆕 Admin Configuration
            modelBuilder.Entity<Admin>(entity =>
            {
                entity.ToTable("Admins");
                entity.HasKey(e => e.AdminId);

                entity.Property(e => e.Username)
                    .IsRequired()
                    .HasMaxLength(50);

                entity.Property(e => e.Role)
                    .IsRequired()
                    .HasMaxLength(20)
                    .HasDefaultValue("ADMIN");

                entity.Property(e => e.IsActive)
                    .HasDefaultValue(true);

                entity.Property(e => e.CreatedAt)
                    .HasDefaultValueSql("GETDATE()");

                entity.HasIndex(e => e.Username)
                    .IsUnique()
                    .HasDatabaseName("UQ_Username");
            });

            // 🆕 Content Configuration
            modelBuilder.Entity<Content>(entity =>
            {
                entity.ToTable("Content");
                entity.HasKey(e => e.ContentId);

                entity.Property(e => e.ContentKey)
                    .IsRequired()
                    .HasMaxLength(100);

                entity.Property(e => e.Category)
                    .IsRequired()
                    .HasMaxLength(50);

                entity.Property(e => e.UpdatedAt)
                    .HasDefaultValueSql("GETDATE()");

                entity.HasIndex(e => e.ContentKey)
                    .IsUnique()
                    .HasDatabaseName("UQ_ContentKey");

                entity.HasIndex(e => e.Category)
                    .HasDatabaseName("IX_Category");

                // ✅ Foreign Key to Admin
                entity.HasOne(c => c.Admin)
                    .WithMany()
                    .HasForeignKey(c => c.UpdatedBy)
                    .OnDelete(DeleteBehavior.SetNull);
            });

            // 🆕 Gallery Configuration
            modelBuilder.Entity<GalleryImage>(entity =>
            {
                entity.ToTable("GalleryImages");
                entity.HasKey(e => e.ImageId);

                // Binary image data stored in database
                entity.Property(e => e.ImageData)
                    .IsRequired();

                entity.Property(e => e.ContentType)
                    .IsRequired()
                    .HasMaxLength(100)
                    .HasDefaultValue("image/jpeg");

                entity.Property(e => e.ImageType)
                    .IsRequired()
                    .HasMaxLength(50)
                    .HasDefaultValue("GALLERY");

                entity.Property(e => e.AltText)
                    .HasMaxLength(200);

                entity.Property(e => e.IsActive)
                    .HasDefaultValue(true);

                entity.Property(e => e.UploadedAt)
                    .HasDefaultValueSql("GETDATE()");

                entity.HasIndex(e => new { e.ImageType, e.IsActive, e.DisplayOrder })
                    .HasDatabaseName("IX_ImageType_Active_Order");

                // ✅ Foreign Key to Admin
                entity.HasOne(g => g.Admin)
                    .WithMany()
                    .HasForeignKey(g => g.UploadedBy)
                    .OnDelete(DeleteBehavior.SetNull);
            });

            // ====================================
            // 🌱 SEED DATA
            // ====================================

            // Seed initial data - 5 courts
            modelBuilder.Entity<Court>().HasData(
                new Court { CourtId = 1, CourtName = "Court 1", PricePerHour = 300.00m, IsActive = true },
                new Court { CourtId = 2, CourtName = "Court 2", PricePerHour = 300.00m, IsActive = true },
                new Court { CourtId = 3, CourtName = "Court 3", PricePerHour = 300.00m, IsActive = true },
                new Court { CourtId = 4, CourtName = "Court 4", PricePerHour = 300.00m, IsActive = true },
                new Court { CourtId = 5, CourtName = "Court 5", PricePerHour = 300.00m, IsActive = true }
            );

            // ✅ Seed Default Admin
            // Password: Admin@123
            // Hash generated using BCrypt with work factor 11
            modelBuilder.Entity<Admin>().HasData(
                new Admin
                {
                    AdminId = 1,
                    Username = "admin",
                    PasswordHash = "$2a$12$1af33r3fDRdE4s7yeyh3vesG3yYUk6Ya2ygHepXRkalg7tm7pYwi.", // TODO: Replace with actual BCrypt hash
                    FullName = "System Administrator",
                    Role = "SUPER_ADMIN",
                    IsActive = true,
                    CreatedAt = new DateTime(2025, 10, 28, 15, 30, 0) // Fixed timestamp for migration
                }
            );

            // 🆕 RefreshToken Configuration
            modelBuilder.Entity<RefreshToken>(entity =>
            {
                entity.ToTable("RefreshTokens");
                entity.HasKey(e => e.TokenId);

                entity.Property(e => e.Token)
                    .IsRequired()
                    .HasMaxLength(500);

                entity.Property(e => e.CreatedAt)
                    .HasDefaultValueSql("GETDATE()");

                entity.HasIndex(e => e.Token)
                    .IsUnique()
                    .HasDatabaseName("UQ_RefreshToken");

                entity.HasIndex(e => new { e.AdminId, e.ExpiresAt })
                    .HasDatabaseName("IX_Admin_Expiry");

                // Foreign Key to Admin
                entity.HasOne(rt => rt.Admin)
                    .WithMany()
                    .HasForeignKey(rt => rt.AdminId)
                    .OnDelete(DeleteBehavior.Cascade);
            });

            // 🆕 TokenBlacklist Configuration
            modelBuilder.Entity<TokenBlacklist>(entity =>
            {
                entity.ToTable("TokenBlacklist");
                entity.HasKey(e => e.Id);

                entity.Property(e => e.Token)
                    .IsRequired()
                    .HasMaxLength(500);

                entity.Property(e => e.BlacklistedAt)
                    .HasDefaultValueSql("GETDATE()");

                entity.HasIndex(e => e.Token)
                    .HasDatabaseName("IX_BlacklistedToken");

                entity.HasIndex(e => e.ExpiresAt)
                    .HasDatabaseName("IX_TokenExpiry");
            });

            // ✅ Seed Essential Content
            modelBuilder.Entity<Content>().HasData(
                new Content
                {
                    ContentId = 1,
                    ContentKey = "CONTACT_PHONE",
                    ContentValue = "+91 9876543210",
                    Category = "CONTACT",
                    UpdatedAt = new DateTime(2025, 10, 28, 15, 30, 0)
                },
                new Content
                {
                    ContentId = 2,
                    ContentKey = "CONTACT_EMAIL",
                    ContentValue = "info@velocity.com",
                    Category = "CONTACT",
                    UpdatedAt = new DateTime(2025, 10, 28, 15, 30, 0)
                },
                new Content
                {
                    ContentId = 3,
                    ContentKey = "CONTACT_ADDRESS",
                    ContentValue = "Velocity Badminton Arena, Bangalore, India",
                    Category = "CONTACT",
                    UpdatedAt = new DateTime(2025, 10, 28, 15, 30, 0)
                },
                new Content
                {
                    ContentId = 4,
                    ContentKey = "PRICING_PER_HOUR",
                    ContentValue = "300",
                    Category = "PRICING",
                    UpdatedAt = new DateTime(2025, 10, 28, 15, 30, 0)
                },
                new Content
                {
                    ContentId = 5,
                    ContentKey = "ABOUT_DESCRIPTION",
                    ContentValue = "Velocity Badminton Arena - Premium badminton courts with state-of-the-art facilities.",
                    Category = "ABOUT",
                    UpdatedAt = new DateTime(2025, 10, 28, 15, 30, 0)
                }
            );
        }
    }
}
