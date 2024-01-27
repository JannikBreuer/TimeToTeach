using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models.Grade;
using TimeToTeach.WebApi.ModelBinder;
using TimeToTeach.WebApi.Models.Dtos.Performance;
using TimeToTeach.WebApi.Models.Requests.Grade;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/courses/{courseId}/performances")]
[Authorize]
public class PerformanceController : ApiControllerBase
{
    private readonly IPerformanceService performanceService;
    private readonly IMapper mapper;

    public PerformanceController(IPerformanceService performanceService,
        IMapper mapper)
    {
        this.performanceService = performanceService;
        this.mapper = mapper;
    }

    [HttpGet]
    public async Task<ActionResult> GetList([ModelBinder(typeof(ShortIdModelBinder))] int courseId,
        [FromQuery] GetPerformancesRequest request)
    {
        var performances =
            await this.performanceService.GetListWithGradesByTypeAsync(courseId, this.TeacherUser.Id, request.From, request.To, request.Type);

        return this.Ok(this.mapper.Map<List<PerformanceDto>>(performances));
    }

    [HttpGet("student/{studentId}")]
    public async Task<ActionResult> GetListFromStudent([ModelBinder(typeof(ShortIdModelBinder))] int courseId,
        [ModelBinder(typeof(ShortIdModelBinder))]
        int studentId, [FromQuery] GetPerformancesRequest request)
    {
        var performances =
            await this.performanceService.GetListWithGradesByTypeAndStudentAsync(courseId, studentId, this.TeacherUser.Id, request.From, request.To, request.Type);

        return this.Ok(this.mapper.Map<List<PerformanceDto>>(performances));
    }

    [HttpGet("average-grades")]
    public async Task<ActionResult> GetAverageGrades([ModelBinder(typeof(ShortIdModelBinder))] int courseId,
        [FromQuery] GetAverageGradeRequest request)
    {
        var result = await this.performanceService.GetAverageGradesFromStudentsAsync(this.TeacherUser.Id, courseId,
            request.Type, request.From, request.To);

        return this.GetActionResultFromResult(
            result.Map(this.mapper.Map<List<CalculatedGradeModel>, List<CalculatedGradeDto>>));
    }
    
    [HttpGet("summaries/student/{studentId}")]
    public async Task<ActionResult> GetGradeSummary([ModelBinder(typeof(ShortIdModelBinder))] int courseId, [ModelBinder(typeof(ShortIdModelBinder))] int studentId, [FromQuery] DateOnly from, [FromQuery] DateOnly to)
    {
        var result =
            await this.performanceService.GetGradeSummaryForStudent(this.TeacherUser.Id, studentId, courseId, from, to);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<GradeSummary, GradeSummaryDto>));
    }

    [HttpGet("summaries")]
    public async Task<ActionResult> GetGradeSummaries([ModelBinder(typeof(ShortIdModelBinder))] int courseId,
        [FromQuery] GetGradeSummariesRequest request)
    {
        var result =
            await this.performanceService.GetGradeSummaries(this.TeacherUser.Id, courseId, request.From, request.To);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<List<GradeSummary>, List<GradeSummaryDto>>));
    }

    [HttpPost]
    public async Task<ActionResult> Create([ModelBinder(typeof(ShortIdModelBinder))] int courseId,
        [FromBody] CreatePerformanceRequest request)
    {
        var result = await this.performanceService
            .CreateAsync(courseId, this.TeacherUser.Id, request.DisplayName, request.Type, request.CreatedAt);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Performance, PerformanceDto>));
    }

    [HttpDelete("{performanceId}")]
    public async Task<ActionResult> Delete([ModelBinder(typeof(ShortIdModelBinder))] int performanceId)
    {
        await this.performanceService.DeleteAsync(performanceId, this.TeacherUser.Id);

        return this.NoContent();
    }

    [HttpPatch("{performanceId}")]
    public async Task<ActionResult> Update([ModelBinder(typeof(ShortIdModelBinder))] int performanceId,
        UpdatePerformanceRequest request)
    {
        var result = await this.performanceService.UpdateAsync(this.TeacherUser.Id,
            new UpdatePerformanceEntry(request.CreatedAtFilterDate, performanceId, request.DisplayName));

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Performance, PerformanceDto>));
    }
}