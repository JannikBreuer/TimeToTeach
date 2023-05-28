using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Models.Dtos.CourseGradeEntry;
using TimeToTeach.WebApi.Models.Requests;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/subject/{subjectId}/class/${classId}/course-grade-entries")]
[Authorize]
public class CourseGradeEntryController : ApiControllerBase
{
    private readonly ICourseGradeEntryService courseGradeEntryService;
    private readonly IMapper mapper;
    private readonly Guid subjectId;
    private readonly Guid classId;

    public CourseGradeEntryController(Guid subjectId, Guid classId, ICourseGradeEntryService courseGradeEntryService,
        IMapper mapper)
    {
        this.courseGradeEntryService = courseGradeEntryService;
        this.mapper = mapper;
        this.subjectId = subjectId;
        this.classId = classId;
    }

    [HttpGet]
    public async Task<ActionResult> GetList(GradeType type)
    {
        var courseGrades =
            await this.courseGradeEntryService.GetListWithGradesByType(this.classId, this.subjectId, this.TeacherUser.Id, type);

        return this.Ok(this.mapper.Map<IList<CourseGradeEntryDto>>(courseGrades));
    }

    [HttpPost]
    public async Task<ActionResult> Create(CreateCourseGradeEntryRequest request)
    {
        var result = await this.courseGradeEntryService.CreateAsync(this.classId, this.subjectId, this.TeacherUser.Id,
            request.DisplayName, request.Type);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<CourseGradeEntry, CourseGradeEntryDto>));
    }
}