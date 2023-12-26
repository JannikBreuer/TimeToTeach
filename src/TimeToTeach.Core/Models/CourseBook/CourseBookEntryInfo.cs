namespace TimeToTeach.Core.Models.CourseBook;

public record CourseBookEntryInfo(int Id, string Title, string? Notes, int Hour, DateOnly Date);