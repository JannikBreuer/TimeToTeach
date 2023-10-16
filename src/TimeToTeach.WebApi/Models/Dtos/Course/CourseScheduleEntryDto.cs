namespace TimeToTeach.WebApi.Models.Dtos.Course;

public record CourseScheduleEntryDto(Guid CourseId, int Hour, DayOfWeek DayOfWeek, int Cycle);
