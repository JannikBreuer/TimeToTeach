namespace TimeToTeach.WebApi.Models.Requests;

public record CreateCourseScheduleEntryRequest(int Hour, DayOfWeek DayOfWeek, int Cycle);