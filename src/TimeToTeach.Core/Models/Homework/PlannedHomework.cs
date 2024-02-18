namespace TimeToTeach.Core.Models.Homework;

/// <summary>
/// Is used for adding new homeworks in a schedule
/// </summary>
public record PlannedHomework(int HomeworkId, string Title, DateOnly PlannedDate, int PlannedHour, List<HomeworkFile> Files);
