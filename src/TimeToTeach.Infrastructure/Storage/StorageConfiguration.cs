namespace TimeToTeach.Infrastructure.Storage;

public class StorageConfiguration
{
    public string ConnectionString { get; set; } = null!;
    
    public int ExpirationDays { get; set; }
}