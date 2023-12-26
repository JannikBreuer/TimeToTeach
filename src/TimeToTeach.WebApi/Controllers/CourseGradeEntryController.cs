using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Grade;
using TimeToTeach.WebApi.Models.Dtos.CourseGradeEntry;
using TimeToTeach.WebApi.Models.Requests;
using TimeToTeach.WebApi.Models.Requests.Grade;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/courses/{courseId}/course-grade-entries")]
[Authorize]
public class CourseGradeEntryController : ApiControllerBase
{
    private readonly ICourseGradeEntryService courseGradeEntryService;
    private readonly IMapper mapper;

    public CourseGradeEntryController(ICourseGradeEntryService courseGradeEntryService,
        IMapper mapper)
    {
        this.courseGradeEntryService = courseGradeEntryService;
        this.mapper = mapper;
    }

    [HttpGet]
    public async Task<ActionResult> GetList(int courseId, [FromQuery]GetCourseGradesRequest request)
    {
        var courseGrades =
            await this.courseGradeEntryService.GetListWithGradesByTypeAsync(courseId, this.TeacherUser.Id, request.Type);

        return this.Ok(this.mapper.Map<IList<CourseGradeEntryDto>>(courseGrades));
    }

    [HttpGet("average-grades")]
    public async Task<ActionResult> GetAverageGrades(int courseId, [FromQuery]GetAverageGradeRequest request)
    {
        var result = await this.courseGradeEntryService.GetAverageGradesFromStudentsAsync(this.TeacherUser.Id, courseId, request.Type, request.From, request.To);

        return this.GetActionResultFromResult(result);
    }

    [HttpGet("end-grades")]
    public async Task<ActionResult> GetEndGrades(int courseId, [FromQuery]GetEndGradeRequest request)
    {
        var result = await this.courseGradeEntryService.GetGradeSummaries(this.TeacherUser.Id, courseId, request.From, request.To);
    
        return this.GetActionResultFromResult(result);
    }

    [HttpGet("summary")]
    public async Task<ActionResult> GetCourseGradeSummary(int courseId, [FromQuery]GetGradeSummaryRequest request)
    {
        var endGradesResult = await this.courseGradeEntryService.GetGradeSummaries(this.TeacherUser.Id, courseId, request.From, request.To);

        return this.GetActionResultFromResult(endGradesResult);
    }
    
    [HttpPost]
    public async Task<ActionResult> Create(int courseId, [FromBody]CreateCourseGradeEntryRequest request)
    {
        var result = await this.courseGradeEntryService
            .CreateAsync(courseId, this.TeacherUser.Id, request.DisplayName, request.Type, request.CreatedAt);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<CourseGradeEntry, CourseGradeEntryDto>));
    }

    [HttpDelete("{courseGradeEntryId}")]
    public async Task<ActionResult> Delete(int courseGradeEntryId)
    {
        await this.courseGradeEntryService.DeleteAsync(courseGradeEntryId, this.TeacherUser.Id);
        
        return this.NoContent();
    }

    [HttpPatch("{courseGradeEntryId}")]
    public async Task<ActionResult> Update(int courseGradeEntryId, UpdateCourseGradeEntryRequest request)
    {
        var result = await this.courseGradeEntryService.UpdateAsync(this.TeacherUser.Id,
            new UpdateCourseGradeEntryModel(request.CreatedAtFilterDate, courseGradeEntryId, request.DisplayName));
        
        return this.GetActionResultFromResult(result.Map(this.mapper.Map<CourseGradeEntry, CourseGradeEntryDto>));
    }
}