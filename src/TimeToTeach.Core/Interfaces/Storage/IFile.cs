namespace TimeToTeach.Core.Interfaces.Storage;

public interface IFile
{
    public string FileName { get; }
    
    public Stream OpenReadStream();

    public long Length { get; }
    
    public string ContentType { get; }
}