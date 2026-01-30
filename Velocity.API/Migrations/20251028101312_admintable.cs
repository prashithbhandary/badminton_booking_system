using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Velocity.API.Migrations
{
    /// <inheritdoc />
    public partial class admintable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Admins",
                columns: table => new
                {
                    AdminId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Username = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    PasswordHash = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    FullName = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Role = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false, defaultValue: "ADMIN"),
                    IsActive = table.Column<bool>(type: "bit", nullable: false, defaultValue: true),
                    LastLoginAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETDATE()")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Admins", x => x.AdminId);
                });

            migrationBuilder.CreateTable(
                name: "Content",
                columns: table => new
                {
                    ContentId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ContentKey = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    ContentValue = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Category = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    UpdatedBy = table.Column<int>(type: "int", nullable: true),
                    UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETDATE()")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Content", x => x.ContentId);
                    table.ForeignKey(
                        name: "FK_Content_Admins_UpdatedBy",
                        column: x => x.UpdatedBy,
                        principalTable: "Admins",
                        principalColumn: "AdminId",
                        onDelete: ReferentialAction.SetNull);
                });

            migrationBuilder.CreateTable(
                name: "GalleryImages",
                columns: table => new
                {
                    ImageId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ImageUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    ImageType = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false, defaultValue: "GALLERY"),
                    Title = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    Description = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    DisplayOrder = table.Column<int>(type: "int", nullable: false),
                    IsActive = table.Column<bool>(type: "bit", nullable: false, defaultValue: true),
                    UploadedBy = table.Column<int>(type: "int", nullable: true),
                    UploadedAt = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETDATE()")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_GalleryImages", x => x.ImageId);
                    table.ForeignKey(
                        name: "FK_GalleryImages_Admins_UploadedBy",
                        column: x => x.UploadedBy,
                        principalTable: "Admins",
                        principalColumn: "AdminId",
                        onDelete: ReferentialAction.SetNull);
                });

            migrationBuilder.InsertData(
                table: "Admins",
                columns: new[] { "AdminId", "CreatedAt", "FullName", "IsActive", "LastLoginAt", "PasswordHash", "Role", "Username" },
                values: new object[] { 1, new DateTime(2025, 10, 28, 15, 30, 0, 0, DateTimeKind.Unspecified), "System Administrator", true, null, "$2a$12$1af33r3fDRdE4s7yeyh3vesG3yYUk6Ya2ygHepXRkalg7tm7pYwi.", "SUPER_ADMIN", "admin" });

            migrationBuilder.InsertData(
                table: "Content",
                columns: new[] { "ContentId", "Category", "ContentKey", "ContentValue", "UpdatedAt", "UpdatedBy" },
                values: new object[,]
                {
                    { 1, "CONTACT", "CONTACT_PHONE", "+91 9876543210", new DateTime(2025, 10, 28, 15, 30, 0, 0, DateTimeKind.Unspecified), null },
                    { 2, "CONTACT", "CONTACT_EMAIL", "info@velocity.com", new DateTime(2025, 10, 28, 15, 30, 0, 0, DateTimeKind.Unspecified), null },
                    { 3, "CONTACT", "CONTACT_ADDRESS", "Velocity Badminton Arena, Bangalore, India", new DateTime(2025, 10, 28, 15, 30, 0, 0, DateTimeKind.Unspecified), null },
                    { 4, "PRICING", "PRICING_PER_HOUR", "300", new DateTime(2025, 10, 28, 15, 30, 0, 0, DateTimeKind.Unspecified), null },
                    { 5, "ABOUT", "ABOUT_DESCRIPTION", "Velocity Badminton Arena - Premium badminton courts with state-of-the-art facilities.", new DateTime(2025, 10, 28, 15, 30, 0, 0, DateTimeKind.Unspecified), null }
                });

            migrationBuilder.CreateIndex(
                name: "UQ_Username",
                table: "Admins",
                column: "Username",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Category",
                table: "Content",
                column: "Category");

            migrationBuilder.CreateIndex(
                name: "IX_Content_UpdatedBy",
                table: "Content",
                column: "UpdatedBy");

            migrationBuilder.CreateIndex(
                name: "UQ_ContentKey",
                table: "Content",
                column: "ContentKey",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_GalleryImages_UploadedBy",
                table: "GalleryImages",
                column: "UploadedBy");

            migrationBuilder.CreateIndex(
                name: "IX_ImageType_Active_Order",
                table: "GalleryImages",
                columns: new[] { "ImageType", "IsActive", "DisplayOrder" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Content");

            migrationBuilder.DropTable(
                name: "GalleryImages");

            migrationBuilder.DropTable(
                name: "Admins");
        }
    }
}
