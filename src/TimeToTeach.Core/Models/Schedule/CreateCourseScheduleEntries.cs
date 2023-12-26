namespace TimeToTeach.Core.Models.Schedule;

public record CreateCourseScheduleEntries(DayOfWeek DayOfWeek, int[] Hours, int? Cycle, int ScheduleId);
