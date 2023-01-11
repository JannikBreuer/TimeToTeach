using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Services;
using TimeToTeach.WebApi.Models;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/subjects")]
public class SubjectController : ApiControllerBase
{
    private readonly ISubjectService subjectService;
    private readonly IMapper mapper;

    public SubjectController(ISubjectService subjectService,
        ITeacherService teacherService,
        IMapper mapper)
        :base(teacherService)
    {
        this.subjectService = subjectService;
        this.mapper = mapper;
    }

    [HttpPost]
    public async Task<ActionResult> Create(CreateSubjectDto request)
    {
        var teacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.subjectService.CreateSubjectAsync(request.Name, teacherProfile.Id);

        if (result.IsSuccess)
        {
            return Ok(new SubjectDto
            {
                Classes = new List<ClassOverviewDto>(),
                DateCreated = result.Value.DateCreated,
                Name = result.Value.Name
            });
        }

        if (result.Status == ResultStatus.Conflict)
        {
            return this.Conflict(result.ErrorMessage);
        }

        return BadRequest(result.ErrorMessage);
    }

    [HttpGet]
    public async Task<ActionResult> GetList()
    {
        var teacherProfile = await this.GetCurrentTeacherProfileAsync();

        var subjects = await this.subjectService.GetListAsync(teacherProfile.Id);

        return Ok(this.mapper.Map<IList<SubjectDto>>(subjects));
    }
}
