namespace TimeToTeach.Core.Models.CourseBook;

public record CourseBookEntryModel(string Title, string? Notes, int Hour, DateOnly Date, List<PlannedHomeworks> PlannedHomeworks, List<DueHomework> DueHomeworks);