using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.WebApi.Models;
using TimeToTeach.WebApi.Models.Requests;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/classes")]
[Authorize]
public class ClassController : ApiControllerBase
{
    private readonly IClassService classService;
    private readonly IMapper mapper;

    public ClassController(ITeacherService teacherService,
        IClassService classService,
        IMapper mapper)
        : base(teacherService)
    {
        this.classService = classService;
        this.mapper = mapper;
    }

    [HttpPost]
    public async Task<ActionResult> Create(CreateClassRequest request)
    {
        var currentTeacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.classService.CreateAsync(request.Name, currentTeacherProfile.Id, request.SubjectName);

        return this.GetActionResultFromResult(result.Map((createdClass) => new CreateClassResponse
        {
            CreatedAt = createdClass.CreatedAt,
            RelatedSubjectName = request.SubjectName,
            Name = createdClass.Name
        }));
    }

    [HttpGet]
    public async Task<ActionResult> GetList()
    {
        var currentTeacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.classService.GetList(currentTeacherProfile.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<IList<Class>, IList<ClassDto>>));
    }

    [HttpDelete("{name}")]
    public async Task<ActionResult> Delete([FromRoute]string name)
    {
        var currentTeacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.classService.DeleteAsync(name, currentTeacherProfile.Id);

        return this.GetActionResultFromResult(result);
    }

    [HttpPost("{name}/rename")]
    public async Task<ActionResult> Rename([FromRoute] string subjectName, [FromRoute] string name ,RenameClassRequest request)
    {
        var currentTeacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.classService.RenameClassAsync(name, request.NewName, currentTeacherProfile.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Class, ClassDto>));
    }
}
