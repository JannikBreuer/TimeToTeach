using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Services;
using TimeToTeach.WebApi.Models;
using TimeToTeach.WebApi.Models.Requests;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/subjects/{subjectName}/classes")]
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
    public async Task<ActionResult> Create([FromRoute] string subjectName, CreateClassRequest request)
    {
        var currentTeacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.classService.CreateAsync(request.Name, subjectName, currentTeacherProfile.Id);

        if (result.IsSuccess)
        {
            return this.Ok(new CreateClassResponse
            {
                CreatedAt = result.Value.CreatedAt,
                RelatedSubjectName = subjectName,
                Name = result.Value.Name
            });
        }

        if (result.Status == ResultStatus.NotFound)
        {
            return this.NotFound(result.ErrorMessage);
        }

        return this.Conflict(result.ErrorMessage);
    }

    [HttpGet]
    public async Task<ActionResult> GetList([FromRoute] string subjectName)
    {
        var currentTeacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.classService.GetListBySubjectAsync(subjectName, currentTeacherProfile.Id);

        if (result.IsSuccess)
        {
            return this.Ok(this.mapper.Map<IList<Class>, IList<ClassDto>>(result.Value));
        }

        return this.NotFound(result.ErrorMessage);
    }

    [HttpDelete("{name}")]
    public async Task<ActionResult> Delete([FromRoute] string subjectName, [FromRoute]string name)
    {
        var currentTeacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.classService.DeleteAsync(name, subjectName, currentTeacherProfile.Id);

        if (result.IsSuccess)
        {
            return this.NoContent();
        }

        return this.NotFound(result.ErrorMessage);
    }

    [HttpPost("{name}/rename")]
    public async Task<ActionResult> Rename([FromRoute] string subjectName, [FromRoute] string name ,RenameClassRequest request)
    {
        var currentTeacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.classService.RenameClassAsync(subjectName, name, request.NewName, currentTeacherProfile.Id);

        if (result.IsSuccess)
        {
            return this.Ok(this.mapper.Map<Class, ClassDto>(result.Value));
        }

        return NotFound(result.ErrorMessage);
    }
}
