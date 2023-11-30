namespace TimeToTeach.Core.Models.CourseBook;

public record CreateCourseBookEntry(Guid CourseId, DateOnly Date, int Hour, string? Notes, string Title, List<PlannedHomeworks> PlannedHomeworks);
