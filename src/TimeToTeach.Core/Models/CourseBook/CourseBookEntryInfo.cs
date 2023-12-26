namespace TimeToTeach.Core.Models.CourseBook;

public record CourseBookEntryInfo(Guid Id, string Title, string? Notes, int Hour, DateOnly Date);