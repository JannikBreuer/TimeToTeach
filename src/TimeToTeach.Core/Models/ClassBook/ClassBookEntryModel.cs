namespace TimeToTeach.Core.Models.ClassBook;

public record ClassBookEntryModel(string Title, string? Notes, int Hour, DateOnly Date, List<PlannedHomeworks> PlannedHomeworks, List<DueHomework> DueHomeworks);