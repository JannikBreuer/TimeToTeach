using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Models.Dtos.CourseGradeEntry;
using TimeToTeach.WebApi.Models.Requests;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/subjects/{subjectId}/classes/{classId}/course-grade-entries")]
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
    public async Task<ActionResult> GetList(Guid subjectId, Guid classId, [FromQuery]GetCourseGradesRequest request)
    {
        var courseGrades =
            await this.courseGradeEntryService.GetListWithGradesByType(classId, subjectId, this.TeacherUser.Id, request.Type, request.From, request.To);

        return this.Ok(this.mapper.Map<IList<CourseGradeEntryDto>>(courseGrades));
    }

    [HttpGet("average-grades")]
    public async Task<ActionResult> GetAverageGrades(Guid subjectId, Guid classId, GetAverageGradeRequest request)
    {
        var result = await this.courseGradeEntryService.GetAverageGradesFromStudentsAsync(this.TeacherUser.Id, subjectId, classId, request.GradeType, request.From, request.To);

        return this.GetActionResultFromResult(result);
    }

    [HttpGet("end-grades")]
    public async Task<ActionResult> GetEndGrades(Guid subjectId, Guid classId, GetEndGradeRequest request)
    {
        var result = await this.courseGradeEntryService.GetEndGradesFromStudents(this.TeacherUser.Id, subjectId, classId, request.From, request.To);
    
        return this.GetActionResultFromResult(result);
    }

    [HttpPost]
    public async Task<ActionResult> Create(Guid subjectId, Guid classId, CreateCourseGradeEntryRequest request)
    {
        var result = await this.courseGradeEntryService
            .CreateAsync(classId, subjectId, this.TeacherUser.Id, request.DisplayName, request.Type, request.CreatedAt);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<CourseGradeEntry, CourseGradeEntryDto>));
    }
}