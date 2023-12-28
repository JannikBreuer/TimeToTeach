using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Schedule;
using TimeToTeach.Core.Services;
using TimeToTeach.WebApi.ModelBinder;
using TimeToTeach.WebApi.Models.Requests;
using TimeToTeach.WebApi.Models.Requests.Schedule;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/courses/{courseId}/schedules/{scheduleId}/entries")]
public class CourseScheduleEntryController : ApiControllerBase
{
    private readonly ICourseScheduleService courseScheduleService;

    public CourseScheduleEntryController(ICourseScheduleService courseScheduleService)
    {
        this.courseScheduleService = courseScheduleService;
    }

    [HttpPost]
    public async Task<ActionResult> Create([ModelBinder(typeof(ShortIdModelBinder))] int scheduleId, [FromBody] CreateCourseScheduleEntriesRequest request)
    {

        var successParsingDay = Enum.TryParse(request.DayOfWeek, out DayOfWeek dayOfWeek);

        if (!successParsingDay)
        {
            return this.BadRequest("Provide a valid day name!");
        }

        var result = await this.courseScheduleService.CreateCourseScheduleEntriesAsync(new CreateCourseScheduleEntries(dayOfWeek, request.Hours, request.Cycle, scheduleId));

        if (!result.IsSuccess) return this.GetActionResultFromResult(result);
        
        // Since you can only create one day per request just return the first entry
        var scheduleDays = CourseScheduleService.ConvertScheduleEntries(result.Value!);

        return this.Ok(scheduleDays.First());

    }

    [HttpDelete]
    public async Task<ActionResult> Delete([ModelBinder(typeof(ShortIdModelBinder))] int scheduleId, DeleteCourseScheduleDayRequest request)
    {
        await this.courseScheduleService.DeleteCourseScheduleDayAsync(this.TeacherUser.Id, scheduleId, request.DayOfWeek, request.Cycle);

        return this.NoContent();
    }
}
