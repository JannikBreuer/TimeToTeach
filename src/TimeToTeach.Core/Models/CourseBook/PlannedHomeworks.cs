namespace TimeToTeach.Core.Models.CourseBook;

/// <summary>
/// Is used for adding new homeworks in a schedule
/// </summary>
public record PlannedHomeworks(int? HomeworkId, string Title, DateOnly Date, int Hour);
