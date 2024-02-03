using TimeToTeach.Core.Models.Homework;

namespace TimeToTeach.Core.Models.CourseBook;

public record CreateCourseBookEntry(int TeacherId, int CourseId, DateOnly Date, int Hour, string? Notes, string Title, List<NewPlannedHomework> PlannedHomeworks, List<StudentAttendance> StudentAttendances, List<DueHomework> DueHomeworks);
