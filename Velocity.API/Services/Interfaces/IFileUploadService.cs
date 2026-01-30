namespace Velocity.API.Services.Interfaces
{
    public interface IFileUploadService
    {
        Task<string> UploadImageAsync(IFormFile file, string folder);
        Task<bool> DeleteImageAsync(string imageUrl);
        Task<List<string>> UploadMultipleImagesAsync(List<IFormFile> files, string folder);
        Task<byte[]> ConvertToByteArrayAsync(IFormFile file);
        string GetContentType(IFormFile file);
        void ValidateFile(IFormFile file);
    }
}
