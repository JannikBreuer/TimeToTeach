using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Services;
using TimeToTeach.WebApi.ModelBinder;
using TimeToTeach.WebApi.Models.Dtos.Course;
using TimeToTeach.WebApi.Models.Requests.Schedule;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/courses/{courseId}/schedules")]
public class CourseScheduleController : ApiControllerBase
{
    private readonly ICourseScheduleService courseScheduleService;
    private readonly IMapper mapper;

    public CourseScheduleController(ICourseScheduleService courseScheduleService, IMapper mapper)
    {
        this.courseScheduleService = courseScheduleService;
        this.mapper = mapper;
    }
    
    [HttpGet]
    public async Task<ActionResult> Get([ModelBinder(typeof(ShortIdModelBinder))] int courseId, [FromQuery] bool multiWeekSchedule)
    {
        var courseSchedule = await this.courseScheduleService.GetOrCreateCoursesScheduleAsync(this.TeacherUser.Id, courseId, multiWeekSchedule);

        return this.Ok(new CourseScheduleDto
        {
            IsActive = courseSchedule.IsActive,
            IsMultiWeek = courseSchedule.IsMultiWeek,
            StartDate = courseSchedule.StartDate,
            ScheduleEntries = CourseScheduleService.ConvertScheduleEntries(courseSchedule.ScheduleEntries),
            Id = courseSchedule.Id
        });
    }

    [HttpGet("active")]
    public async Task<ActionResult> GetActiveSchedule([ModelBinder(typeof(ShortIdModelBinder))] int courseId)
    {
        var courseSchedule = await this.courseScheduleService.GetActiveCourseScheduleOrCreateAsync(this.TeacherUser.Id, courseId);
        
        return this.Ok(new CourseScheduleDto
        {
            IsActive = courseSchedule.IsActive, 
            IsMultiWeek = courseSchedule.IsMultiWeek, 
            StartDate = courseSchedule.StartDate, 
            ScheduleEntries = CourseScheduleService.ConvertScheduleEntries(courseSchedule.ScheduleEntries), 
            Id = courseSchedule.Id
        });    
    }

    [HttpPost]
    public async Task<ActionResult> Create([ModelBinder(typeof(ShortIdModelBinder))] int courseId, CreateCourseScheduleRequest request)
    {
        var result = await this.courseScheduleService.CreateCourseScheduleAsync(this.TeacherUser.Id, courseId, request.StartDate, request.MultiWeekSchedule, false);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<CourseSchedule, CourseScheduleDto>));
    }

    [HttpDelete("{scheduleId}")]
    public async Task<ActionResult> Delete([ModelBinder(typeof(ShortIdModelBinder))] int scheduleId)
    {
        await this.courseScheduleService.DeleteCourseScheduleAsync(this.TeacherUser.Id, scheduleId);

        return this.NoContent();
    }

    [HttpPatch("{scheduleId}/startDate")]
    public async Task<ActionResult> UpdateStartDate([ModelBinder(typeof(ShortIdModelBinder))] int scheduleId, UpdateCourseScheduleStartDateRequest startDateRequest)
    {
        var result = await this.courseScheduleService.UpdateCourseScheduleStartDateAsync(this.TeacherUser.Id, scheduleId, startDateRequest.NewStartDate);

        // Carefully: Dont update query in frontend with this object. Just update the query manually. We do not include the schedule entries here.
        return this.GetActionResultFromResult(result.Map(this.mapper.Map<CourseSchedule, CourseScheduleDto>));
    }

    [HttpPatch("{scheduleId}/status")]
    public async Task<ActionResult> UpdateActiveStatus([ModelBinder(typeof(ShortIdModelBinder))] int scheduleId, UpdateCourseScheduleStatusRequest request)
    {
        var result = await this.courseScheduleService.UpdateCourseScheduleStatusAsync(this.TeacherUser.Id, scheduleId, request.NewStatus);
        
        // Carefully: Dont update query in frontend with this object. Just update the query manually. We do not include the schedule entries here.
        return this.GetActionResultFromResult(result.Map(this.mapper.Map<CourseSchedule, CourseScheduleDto>));
    }
}
