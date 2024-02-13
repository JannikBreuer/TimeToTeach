using TimeToTeach.Core.Interfaces.Storage;

namespace TimeToTeach.Infrastructure.Tests;

public class File : IFile
{
    public string FileName { get; }

    public Stream FileStream { get; }

    public long Length { get; }

    public string ContentType { get; }
    
    public File(string fileName, long length, string contentType, Stream fileStream)
    {
        this.FileName = fileName;
        this.Length = length;
        this.ContentType = contentType;
        this.FileStream = fileStream;
    }

    public Stream OpenReadStream()
    {
        return this.FileStream;
    }
}
