using TimeToTeach.Core.Models.Homework;

namespace TimeToTeach.Core.Models.CourseBook;

public record UpdateCourseBookEntry(int CourseBookEntryId, string Title, int TeacherId, string? Notes, List<UpdatedPlannedHomework> PlannedHomeworks, List<NewPlannedHomework> NewPlannedHomeworks, List<DueHomework> DueHomeworks, List<StudentAttendance> StudentAttendances);
