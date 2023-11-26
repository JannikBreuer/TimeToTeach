namespace TimeToTeach.Core.Models.ClassBook;

// Todo: Include Homeworks 
public record CreateClassBookEntry(string Title, Guid CourseId, DateOnly Date, int Hour, string? Notes);
