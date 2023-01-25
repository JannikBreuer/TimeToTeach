using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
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

        if (result.IsSuccess)
        {
            return this.Ok(new SubjectDto
            {
                CreatedAt = result.Value.CreatedAt,
                Name = result.Value.Name
            });
        }

        return this.Conflict(result.ErrorMessage);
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

        if (result.IsSuccess)
        {
            return this.NoContent();
        }

        return this.NotFound(result.ErrorMessage);
    }

        [HttpPost("{name}/rename")]
        public async Task<ActionResult> Rename([FromRoute] string name ,RenameClassRequest request)
        {
            var currentTeacherProfile = await this.GetCurrentTeacherProfileAsync();

            var result = await this.subjectService.RenameSubjectAsync(name, request.NewName, currentTeacherProfile.Id);

            if (result.IsSuccess)
            {
                return this.Ok(this.mapper.Map<Subject, SubjectDto>(result.Value));
            }

            return NotFound(result.ErrorMessage);
        }
}
