using TimeToTeach.Core.Interfaces.Storage;

namespace TimeToTeach.Core.Models.Homework;

public record NewPlannedHomework(
    string Title, 
    // The date for which the homework is planned
    DateOnly Date, 
    // The hour for which the homework is planned
    int Hour, 
    List<IFile> Files);