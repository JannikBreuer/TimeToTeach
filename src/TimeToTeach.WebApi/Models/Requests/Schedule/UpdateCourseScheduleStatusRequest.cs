using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests.Schedule;

public record UpdateCourseScheduleStatusRequest([Required] bool NewStatus);

