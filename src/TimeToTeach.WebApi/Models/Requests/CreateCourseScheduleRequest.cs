using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests;

public record CreateCourseScheduleRequest([Required] DateOnly StartDate, bool MultiWeekSchedule);
