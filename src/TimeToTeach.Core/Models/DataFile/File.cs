using TimeToTeach.Core.Interfaces.Storage;

namespace TimeToTeach.Core.Models.DataFile;

public class File : IFile
{
    public string FileName { get; }

    public Stream FileStream { get; }

    public long Length { get; }

    public string ContentType { get; }

    public File(string fileName, Stream fileStream, long length, string contentType)
    {
        this.FileName = fileName;
        this.FileStream = fileStream;
        this.Length = length;
        this.ContentType = contentType;
    }
    
    public Stream OpenReadStream()
    {
        return this.FileStream;
    }
}