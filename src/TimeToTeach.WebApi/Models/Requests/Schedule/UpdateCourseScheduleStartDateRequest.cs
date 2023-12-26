using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests.Schedule
{
    public record UpdateCourseScheduleStartDateRequest([Required] DateOnly NewStartDate);
}
