namespace TimeToTeach.Core.Models.Storage;

public record FileUploadResult(bool Successful,  string FileName, string? FileUrl);