using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Models.Dtos.Course;
using TimeToTeach.WebApi.Models.Requests;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/courses/{courseId}/schedule/{scheduleId}/entries")]
public class CourseScheduleEntryController : ApiControllerBase
{
    private readonly IMapper mapper;
    private readonly ICourseScheduleService courseScheduleService;

    public CourseScheduleEntryController(IMapper mapper, ICourseScheduleService courseScheduleService)
    {
        this.mapper = mapper;
        this.courseScheduleService = courseScheduleService;
    }

    [HttpGet]
    public async Task<ActionResult> GetList(Guid scheduleId)
    {
        var courseScheduleEntries = await this.courseScheduleService.GetCourseScheduleEntriesAsync(scheduleId);

        return this.Ok(this.mapper.Map<List<CourseScheduleEntryDto>>(courseScheduleEntries));
    }

    [HttpPost]
    public async Task<ActionResult> Create(Guid scheduleId,  CreateCourseScheduleEntryRequest request)
    {
        var result = await this.courseScheduleService.CreateCourseScheduleEntryAsync(new CreateCourseScheduleEntry(request.DayOfWeek, request.Hour, request.Cycle, scheduleId));

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<CourseScheduleEntry, CourseScheduleEntryDto>));
    }

    [HttpDelete("{id:guid}")]
    public async Task<ActionResult> Delete(Guid id)
    {
        await this.courseScheduleService.DeleteCourseScheduleEntryAsync(this.TeacherUser.Id, id);

        return this.NoContent();
    }
}
