using TimeToTeach.Core.Models.Storage;

namespace TimeToTeach.Core.Interfaces.Storage;

public interface IStorageService
{
    Task<List<FileUploadResult>> UploadFilesAsync(string containerName, List<IFile> files);
}