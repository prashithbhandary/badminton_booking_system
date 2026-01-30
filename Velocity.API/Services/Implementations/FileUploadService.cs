using Velocity.API.Services.Interfaces;
using Microsoft.Extensions.Configuration;

namespace Velocity.API.Services.Implementations
{
    public class FileUploadService : IFileUploadService
    {
        private readonly IWebHostEnvironment _environment;
        private readonly IConfiguration _configuration;
        private readonly string[] _allowedExtensions = { ".jpg", ".jpeg", ".png", ".gif", ".webp" };
        private const long MaxFileSize = 5 * 1024 * 1024; // 5 MB

        public FileUploadService(IWebHostEnvironment environment, IConfiguration configuration)
        {
            _environment = environment;
            _configuration = configuration;
        }

        public async Task<byte[]> ConvertToByteArrayAsync(IFormFile file)
        {
            if (file == null || file.Length == 0)
                throw new ArgumentException("No file provided");

            ValidateFile(file);

            using var memoryStream = new MemoryStream();
            await file.CopyToAsync(memoryStream);
            return memoryStream.ToArray();
        }

        // ✅ ADD THIS NEW METHOD
        public string GetContentType(IFormFile file)
        {
            return file.ContentType;
        }

        public void ValidateFile(IFormFile file)
        {
            var extension = Path.GetExtension(file.FileName).ToLowerInvariant();

            if (!_allowedExtensions.Contains(extension))
            {
                throw new InvalidOperationException(
                    $"Invalid file type. Allowed types: {string.Join(", ", _allowedExtensions)}");
            }

            if (file.Length > MaxFileSize)
            {
                throw new InvalidOperationException(
                    $"File size exceeds maximum allowed size of {MaxFileSize / 1024 / 1024} MB");
            }
        }
        private string GetUploadBasePath()
        {
            // In production, you can override with appsettings.json
            // "UploadPath": "C:\\PermanentStorage\\Images" or "/var/www/images"
            var customPath = _configuration["UploadPath"];
            
            if (!string.IsNullOrEmpty(customPath) && Directory.Exists(customPath))
            {
                return customPath;
            }
            
            // Default: Use wwwroot in the deployed application folder
            return _environment.WebRootPath ?? Path.Combine(_environment.ContentRootPath, "wwwroot");
        }

        public async Task<string> UploadImageAsync(IFormFile file, string folder)
        {
            try
            {
                // Validate file
                if (file == null || file.Length == 0)
                {
                    throw new ArgumentException("File is required");
                }

                // Check file size
                if (file.Length > MaxFileSize)
                {
                    throw new ArgumentException($"File size exceeds maximum allowed size of {MaxFileSize / (1024 * 1024)} MB");
                }

                // Check file extension
                var extension = Path.GetExtension(file.FileName).ToLowerInvariant();
                if (string.IsNullOrEmpty(extension) || !_allowedExtensions.Contains(extension))
                {
                    throw new ArgumentException($"Invalid file type. Allowed types: {string.Join(", ", _allowedExtensions)}");
                }

                // Generate unique filename
                var fileName = $"{Guid.NewGuid()}{extension}";

                // Create folder path
                var basePath = GetUploadBasePath();
                if (string.IsNullOrEmpty(basePath))
                {
                    throw new InvalidOperationException("WebRootPath is not configured. Cannot determine upload directory.");
                }

                var uploadPath = Path.Combine(basePath, "images", folder);
                
                // Ensure directory exists
                if (!Directory.Exists(uploadPath))
                {
                    Directory.CreateDirectory(uploadPath);
                }

                // Save file
                var filePath = Path.Combine(uploadPath, fileName);
                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await file.CopyToAsync(stream);
                }

                // Return relative URL
                return $"/images/{folder}/{fileName}";
            }
            catch (Exception ex) when (!(ex is ArgumentException))
            {
                throw new InvalidOperationException($"Failed to upload image: {ex.Message}", ex);
            }
        }

        public async Task<List<string>> UploadMultipleImagesAsync(List<IFormFile> files, string folder)
        {
            var uploadedUrls = new List<string>();

            foreach (var file in files)
            {
                try
                {
                    var url = await UploadImageAsync(file, folder);
                    uploadedUrls.Add(url);
                }
                catch
                {
                    // Skip invalid files
                    continue;
                }
            }

            return uploadedUrls;
        }

        public async Task<bool> DeleteImageAsync(string imageUrl)
        {
            try
            {
                // Convert URL to physical path
                var relativePath = imageUrl.TrimStart('/').Replace("/", Path.DirectorySeparatorChar.ToString());
                var basePath = GetUploadBasePath();
                var filePath = Path.Combine(basePath, relativePath);

                if (File.Exists(filePath))
                {
                    await Task.Run(() => File.Delete(filePath));
                    return true;
                }

                return false;
            }
            catch
            {
                return false;
            }
        }
    }
}
