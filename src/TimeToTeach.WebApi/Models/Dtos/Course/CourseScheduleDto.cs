using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Dtos.Course;

public record CourseScheduleDto(DateOnly StartDate, List<ScheduleDay> ScheduleEntries);
