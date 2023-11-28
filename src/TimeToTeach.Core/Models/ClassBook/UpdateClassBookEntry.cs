namespace TimeToTeach.Core.Models.ClassBook;

public record UpdateClassBookEntry(Guid ClassBookEntryId, string Title, Guid TeacherId, string? Notes, List<PlannedHomeworks> DueHomeworks, List<DueHomework> CurrentEntryHomeworks);
