namespace TimeToTeach.WebApi.Models.Requests;

public record CreateCourseScheduleEntriesRequest(int[] Hours, DayOfWeek DayOfWeek, int? Cycle);