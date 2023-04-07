using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.WebApi.Models.Dtos.Class;
using TimeToTeach.WebApi.Models.Dtos.Subject;
using TimeToTeach.WebApi.Models.Requests;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/subjects")]
[Authorize]
public class SubjectController : ApiControllerBase
{
    private readonly ISubjectService subjectService;
    private readonly IMapper mapper;

    public SubjectController(ISubjectService subjectService,
        IMapper mapper)
    {
        this.subjectService = subjectService;
        this.mapper = mapper;
    }

    [HttpPost]
    public async Task<ActionResult> Create(CreateSubjectRequest request)
    {
        var result = await this.subjectService.CreateSubjectAsync(request.Name, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Subject, SubjectDto>));
    }

    [HttpGet("{name}")]
    public async Task<ActionResult> GetByName(string name)
    {
        var result = await this.subjectService.GetByNameAsync(name, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Subject, SubjectDto>));
    }

    [HttpGet]
    public async Task<ActionResult> GetList()
    {
        var subjects = await this.subjectService.GetListAsync(this.TeacherUser.Id);

        return this.Ok(this.mapper.Map<IList<SubjectDto>>(subjects));
    }

    [HttpDelete("{name}")]
    public async Task<ActionResult> Delete([FromRoute] string name)
    {
        var result = await this.subjectService.DeleteAsync(name, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result);
    }

    [HttpPost("{name}/rename")]
    public async Task<ActionResult> Rename([FromRoute] string name, RenameSubjectRequest request)
    {
        var result = await this.subjectService.RenameSubjectAsync(name, request.NewName, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Subject, SubjectDto>));
    }

    [HttpGet("{subjectName}/classes")]
    public async Task<ActionResult> GetClassesFromSubject([FromRoute] string subjectName)
    {
        var result = await this.subjectService.GetClassesFromSubjectAsync(subjectName, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<IList<Class>, IList<ClassDto>>));
    }

    [HttpPut("{name}/classes")]
    public async Task<ActionResult> AddClass([FromRoute] string name, AddClassToSubjectRequest request)
    {
        var result = await this.subjectService.AddClassToSubjectAsync(name, request.ClassName, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Subject, SubjectWithClassesDto>));
    }

    [HttpDelete("{name}/classes/{className}")]
    public async Task<ActionResult> RemoveClass([FromRoute] string name, [FromRoute] string className)
    {
        var result = await this.subjectService.RemoveClassFromSubjectAsync(name, className, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Subject, SubjectWithClassesDto>));
    }
}
