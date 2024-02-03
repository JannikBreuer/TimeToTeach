using TimeToTeach.Core.Models.Storage;
using TimeToTeach.Infrastructure.Storage;

namespace TimeToTeach.Core.Interfaces.Storage;

public interface IStorageService
{
    Task<List<FileUploadResult>> UploadFilesAsync(string containerName, List<IFile> files);
}