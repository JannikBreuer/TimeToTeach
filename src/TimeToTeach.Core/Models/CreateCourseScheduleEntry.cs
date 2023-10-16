namespace TimeToTeach.Core.Models;

public record CreateCourseScheduleEntry(DayOfWeek DayOfWeek, int Hour, int Cycle, Guid CourseScheduleId);
