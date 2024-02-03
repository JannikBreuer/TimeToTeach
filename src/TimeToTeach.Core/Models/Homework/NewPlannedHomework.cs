using TimeToTeach.Infrastructure.Storage;

namespace TimeToTeach.Core.Models.Homework;

public record NewPlannedHomework(string Title, DateOnly Date, int Hour, List<IFile> Files);