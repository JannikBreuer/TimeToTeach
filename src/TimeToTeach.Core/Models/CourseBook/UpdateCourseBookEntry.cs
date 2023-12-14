namespace TimeToTeach.Core.Models.CourseBook;

public record UpdateCourseBookEntry(Guid CourseBookEntryId, string Title, Guid TeacherId, string? Notes, List<PlannedHomeworks> PlannedHomeworks, List<DueHomework> DueHomeworks, List<StudentAttendance> StudentAttendances);
