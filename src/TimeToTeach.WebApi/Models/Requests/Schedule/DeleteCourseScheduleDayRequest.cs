namespace TimeToTeach.WebApi.Models.Requests.Schedule;

public record DeleteCourseScheduleDayRequest(DayOfWeek DayOfWeek, int? Cycle);
