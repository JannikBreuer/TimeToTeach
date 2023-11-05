using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Services;
using TimeToTeach.WebApi.Models.Dtos.Course;
using TimeToTeach.WebApi.Models.Requests;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/courses/{courseId}/schedule")]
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
    public async Task<ActionResult> Get(Guid courseId)
    {
        var courseSchedule = await this.courseScheduleService.GetOrCreateCoursesScheduleAsync(this.TeacherUser.Id, courseId);
        
        return this.Ok(new CourseScheduleDto(courseSchedule.IsActive, courseSchedule.IsActive, courseSchedule.StartDate, CourseScheduleService.ConvertScheduleEntries(courseSchedule.ScheduleEntries), courseSchedule.Id));
    }

    [HttpPost]
    public async Task<ActionResult> Create(Guid courseId, CreateCourseScheduleRequest request)
    {
        var result = await this.courseScheduleService.CreateCourseScheduleAsync(this.TeacherUser.Id, courseId, request.StartDate);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<CourseSchedule, CourseScheduleDto>));
    }

    [HttpDelete]
    public async Task<ActionResult> Delete(Guid courseId)
    {
        await this.courseScheduleService.DeleteCourseScheduleAsync(this.TeacherUser.Id, courseId);

        return this.NoContent();
    }

    [HttpPatch]
    public async Task<ActionResult> UpdateStartDate(Guid courseId, UpdateCourseScheduleRequest request)
    {
        var result = await this.courseScheduleService.UpdateCourseScheduleAsync(this.TeacherUser.Id, courseId, request.NewStartDate);

        // Carefully: Dont update query in frontend with this object. Just update the query manually. We do not include the schedule entries here.
        return this.GetActionResultFromResult(result.Map(this.mapper.Map<CourseSchedule, CourseScheduleDto>));
    }
}
