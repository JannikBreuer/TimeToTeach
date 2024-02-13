using TimeToTeach.Core.Interfaces.Storage;

namespace TimeToTeach.Core.Models.Homework;

public record UpdatedPlannedHomework(int HomeworkId, string Title, DateOnly PlannedDate, int PlannedHour, List<HomeworkFile> Files, List<IFile>? NewFiles);
