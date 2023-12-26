namespace TimeToTeach.Core.Models.CourseBook;

public record UpdateCourseBookEntry(int CourseBookEntryId, string Title, int TeacherId, string? Notes, List<PlannedHomeworks> PlannedHomeworks, List<DueHomework> DueHomeworks, List<StudentAttendance> StudentAttendances);
