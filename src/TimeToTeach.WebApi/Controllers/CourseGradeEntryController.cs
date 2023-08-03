using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.WebApi.Models.Dtos.CourseGradeEntry;
using TimeToTeach.WebApi.Models.Requests;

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
    public async Task<ActionResult> GetList(Guid courseId, [FromQuery]GetCourseGradesRequest request)
    {
        var courseGrades =
            await this.courseGradeEntryService.GetListWithGradesByType(courseId, this.TeacherUser.Id, request.Type);

        return this.Ok(this.mapper.Map<IList<CourseGradeEntryDto>>(courseGrades));
    }

    [HttpGet("average-grades")]
    public async Task<ActionResult> GetAverageGrades(Guid courseId, [FromQuery]GetAverageGradeRequest request)
    {
        var result = await this.courseGradeEntryService.GetAverageGradesFromStudentsAsync(this.TeacherUser.Id, courseId, request.Type, request.From, request.To);

        return this.GetActionResultFromResult(result);
    }

    [HttpGet("end-grades")]
    public async Task<ActionResult> GetEndGrades(Guid courseId, [FromQuery]GetEndGradeRequest request)
    {
        var result = await this.courseGradeEntryService.GetGradeSummaries(this.TeacherUser.Id, courseId, request.From, request.To);
    
        return this.GetActionResultFromResult(result);
    }

    [HttpGet("summary")]
    public async Task<ActionResult> GetCourseGradeSummary(Guid courseId, [FromQuery]GetGradeSummaryRequest request)
    {
        var endGradesResult = await this.courseGradeEntryService.GetGradeSummaries(this.TeacherUser.Id, courseId, request.From, request.To);

        return this.GetActionResultFromResult(endGradesResult);
    }
    
    [HttpPost]
    public async Task<ActionResult> Create(Guid courseId, [FromBody]CreateCourseGradeEntryRequest request)
    {
        var result = await this.courseGradeEntryService
            .CreateAsync(courseId, this.TeacherUser.Id, request.DisplayName, request.Type, request.CreatedAt);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<CourseGradeEntry, CourseGradeEntryDto>));
    }

    [HttpDelete("{courseGradeId}")]
    public async Task<ActionResult> Delete(string courseGradeId)
    {
        return Ok();
    }

    [HttpPatch]
    public async Task<ActionResult> Update()
    {
        return Ok();
    }
}