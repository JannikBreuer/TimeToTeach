using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests;

public record CreateCourseScheduleEntriesRequest([Required] int[] Hours, [Required] string DayOfWeek, int? Cycle);