using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests
{
    public record UpdateCourseScheduleStartDateRequest([Required] DateOnly NewStartDate);
}
