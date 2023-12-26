namespace TimeToTeach.Core.Models.CourseBook;

public record CourseBookEntryModel(int Id, string Title, string? Notes, int Hour, DateOnly Date, List<PlannedHomeworks> PlannedHomeworks, List<DueHomework> DueHomeworks, List<StudentAttendance> StudentAttendances);