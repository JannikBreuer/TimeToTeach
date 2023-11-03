namespace TimeToTeach.Core.Models;

public record CreateCourseScheduleEntries(DayOfWeek DayOfWeek, int[] Hours, int? Cycle, Guid CourseScheduleId);
