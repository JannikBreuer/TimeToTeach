namespace TimeToTeach.Core.Models.CourseBook;

public record CreateCourseBookEntry(Guid TeacherId, Guid CourseId, DateOnly Date, int Hour, string? Notes, string Title, List<PlannedHomeworks> PlannedHomeworks, List<StudentAttendance> StudentAttendances, List<DueHomework> DueHomeworks);
