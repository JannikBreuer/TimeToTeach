namespace TimeToTeach.WebApi.Models.Dtos.Course;

public record CourseScheduleDto(DateOnly StartDate, List<CourseScheduleEntryDto> CourseScheduleEntries);
