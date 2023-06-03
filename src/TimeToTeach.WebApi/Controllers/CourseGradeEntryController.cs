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
    public async Task<ActionResult> GetList(Guid subjectId, Guid classId, [FromQuery] GradeType type)
    {
        var courseGrades =
            await this.courseGradeEntryService.GetListWithGradesByType(classId, subjectId, this.TeacherUser.Id, type);

        return this.Ok(this.mapper.Map<IList<CourseGradeEntryDto>>(courseGrades));
    }

    [HttpPost]
    public async Task<ActionResult> Create(Guid subjectId, Guid classId, CreateCourseGradeEntryRequest request)
    {
        var result = await this.courseGradeEntryService.CreateAsync(classId, subjectId, this.TeacherUser.Id,
            request.DisplayName, request.Type);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<CourseGradeEntry, CourseGradeEntryDto>));
    }
}