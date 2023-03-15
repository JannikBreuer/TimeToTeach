using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Models;
using TimeToTeach.WebApi.Models.Dtos.Class;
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
        var result = await this.classService.CreateAsync(request.Name, this.TeacherUser.Id, request.SubjectName);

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
        var result = await this.classService.GetList(this.TeacherUser.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<IList<Class>, IList<ClassDto>>));
    }

    [HttpDelete("{name}")]
    public async Task<ActionResult> Delete([FromRoute] string name)
    {
        var result = await this.classService.DeleteAsync(name, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result);
    }

    [HttpPatch("{name}")]
    public async Task<ActionResult> Update([FromRoute] string name , UpdateClassRequest request)
    {
        var result = await this.classService.UpdateClassAsync(new UpdateClass
        {
            StudentIds = request.StudentIds,
            TeacherId = this.TeacherUser.Id,
            Name = name,
            NewName = request.NewName
        });

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Class, ClassWithStudentsDto>));
    }
}
