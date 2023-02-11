using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Services;
using TimeToTeach.WebApi.Models;
using TimeToTeach.WebApi.Models.Requests;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/subjects")]
[Authorize]
public class SubjectController : ApiControllerBase
{
    private readonly ISubjectService subjectService;
    private readonly IMapper mapper;

    public SubjectController(ISubjectService subjectService,
        ITeacherService teacherService,
        IMapper mapper)
        : base(teacherService)
    {
        this.subjectService = subjectService;
        this.mapper = mapper;
    }

    [HttpPost]
    public async Task<ActionResult> Create(CreateSubjectRequest request)
    {
        var teacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.subjectService.CreateSubjectAsync(request.Name, teacherProfile.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Subject, SubjectDto>));
    }

    [HttpGet]
    public async Task<ActionResult> GetList()
    {
        var teacherProfile = await this.GetCurrentTeacherProfileAsync();

        var subjects = await this.subjectService.GetListAsync(teacherProfile.Id);

        return this.Ok(this.mapper.Map<IList<SubjectDto>>(subjects));
    }

    [HttpDelete("{name}")]
    public async Task<ActionResult> Delete([FromRoute] string name)
    {
        var teacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.subjectService.DeleteAsync(name, teacherProfile.Id);

        return this.GetActionResultFromResult(result);
    }

    [HttpPost("{name}/rename")]
    public async Task<ActionResult> Rename([FromRoute] string name, RenameSubjectRequest request)
    {
        var currentTeacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.subjectService.RenameSubjectAsync(name, request.NewName, currentTeacherProfile.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Subject, SubjectDto>));
    }

    [HttpGet("{subjectName}/classes")]
    public async Task<ActionResult> GetClassesFromSubject([FromRoute] string subjectName)
    {
        var currentTeacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.subjectService.GetClassesFromSubjectAsync(subjectName, currentTeacherProfile.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<IList<Class>, IList<ClassDto>>));
    }

    [HttpPut("{name}/classes")]
    public async Task<ActionResult> AddClass([FromRoute] string name, AddClassToSubjectRequest request)
    {
        var currentTeacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.subjectService.AddClassToSubjectAsync(name, request.ClassName, currentTeacherProfile.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Subject, SubjectWithClassesDto>));
    }

    [HttpDelete("{name}/classes/{className}")]
    public async Task<ActionResult> RemoveClass([FromRoute] string name, [FromRoute] string className)
    {
        var currentTeacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.subjectService.RemoveClassFromSubjectAsync(name, className, currentTeacherProfile.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Subject, SubjectWithClassesDto>));
    }
}
