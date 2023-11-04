using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests
{
    public record UpdateCourseScheduleRequest([Required] DateOnly NewStartDate);
}
