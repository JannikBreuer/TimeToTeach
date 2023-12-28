namespace TimeToTeach.Core.Models.CourseBook;

public record UpdateCourseBookEntry(int CourseBookEntryId, string Title, int TeacherId, string? Notes, List<PlannedHomework> PlannedHomeworks, List<NewPlannedHomework> NewPlannedHomeworks, List<DueHomework> DueHomeworks, List<StudentAttendance> StudentAttendances);
