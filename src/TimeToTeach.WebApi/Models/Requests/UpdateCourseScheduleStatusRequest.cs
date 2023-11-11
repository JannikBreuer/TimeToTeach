using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests;

public record UpdateCourseScheduleStatusRequest([Required] bool NewStatus);

