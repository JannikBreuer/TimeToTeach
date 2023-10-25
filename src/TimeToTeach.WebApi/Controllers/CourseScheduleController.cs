using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.WebApi.Models.Dtos.Course;
using TimeToTeach.WebApi.Models.Requests;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/course/{courseId}/schedule")]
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
        var courseSchedule = await this.courseScheduleService.FindCourseScheduleAsync(this.TeacherUser.Id, courseId);

        if (courseSchedule == null)
        {
            return this.NotFound();
        }

        return this.Ok(this.mapper.Map<CourseScheduleDto>(courseSchedule));
    }

    [HttpPost]
    public async Task<ActionResult> Create(Guid courseId, CreateCourseScheduleRequest request)
    {
        var result = await this.courseScheduleService.CreateCourseSchedule(this.TeacherUser.Id, courseId, request.StartDate);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<CourseSchedule, CourseScheduleDto>));
    }

    [HttpDelete]
    public async Task<ActionResult> Delete(Guid courseId)
    {
        await this.courseScheduleService.DeleteCourseScheduleAsync(this.TeacherUser.Id, courseId);

        return this.NoContent();
    }
}
