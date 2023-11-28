namespace TimeToTeach.Core.Models.ClassBook;

public record CreateClassBookEntry(Guid CourseId, DateOnly Date, int Hour, string? Notes, string Title, List<PlannedHomeworks> PlannedHomeworks);
