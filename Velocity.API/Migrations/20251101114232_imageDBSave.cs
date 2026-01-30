using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Velocity.API.Migrations
{
    /// <inheritdoc />
    public partial class imageDBSave : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ImageUrl",
                table: "GalleryImages");

            migrationBuilder.AddColumn<string>(
                name: "AltText",
                table: "GalleryImages",
                type: "nvarchar(200)",
                maxLength: 200,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "ContentType",
                table: "GalleryImages",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: false,
                defaultValue: "image/jpeg");

            migrationBuilder.AddColumn<byte[]>(
                name: "ImageData",
                table: "GalleryImages",
                type: "varbinary(max)",
                nullable: false,
                defaultValue: new byte[0]);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "AltText",
                table: "GalleryImages");

            migrationBuilder.DropColumn(
                name: "ContentType",
                table: "GalleryImages");

            migrationBuilder.DropColumn(
                name: "ImageData",
                table: "GalleryImages");

            migrationBuilder.AddColumn<string>(
                name: "ImageUrl",
                table: "GalleryImages",
                type: "nvarchar(500)",
                maxLength: 500,
                nullable: false,
                defaultValue: "");
        }
    }
}
