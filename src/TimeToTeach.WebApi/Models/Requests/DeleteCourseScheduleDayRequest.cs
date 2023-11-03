namespace TimeToTeach.WebApi.Models.Requests;

public record DeleteCourseScheduleDayRequest(DayOfWeek DayOfWeek, int? Cycle);
