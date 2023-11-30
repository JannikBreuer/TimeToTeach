namespace TimeToTeach.Core.Models.CourseBook;

/// <summary>
/// Is used for adding new homeworks in a schedule
/// </summary>
public record PlannedHomeworks(string Title, DateOnly Date, int Hour);
