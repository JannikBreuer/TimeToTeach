using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Dtos.Course;

public record CourseScheduleDto(bool IsActive, bool IsMultiWeek, DateOnly StartDate, List<ScheduleDay> ScheduleEntries, Guid Id);
