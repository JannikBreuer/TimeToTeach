namespace TimeToTeach.Core.Models.CourseBook;

public record CreateCourseBookEntry(int TeacherId, int CourseId, DateOnly Date, int Hour, string? Notes, string Title, List<PlannedHomeworks> PlannedHomeworks, List<StudentAttendance> StudentAttendances, List<DueHomework> DueHomeworks);
