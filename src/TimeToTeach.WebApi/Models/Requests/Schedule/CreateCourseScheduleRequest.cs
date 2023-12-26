using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests.Schedule;

public record CreateCourseScheduleRequest([Required] DateOnly StartDate, bool MultiWeekSchedule);
