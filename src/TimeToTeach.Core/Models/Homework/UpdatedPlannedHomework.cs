using TimeToTeach.Infrastructure.Storage;

namespace TimeToTeach.Core.Models.Homework;

public record UpdatedPlannedHomework(int HomeworkId, string Title, DateOnly Date, int Hour, List<HomeworkFile> Files, List<IFile>? NewFiles);
