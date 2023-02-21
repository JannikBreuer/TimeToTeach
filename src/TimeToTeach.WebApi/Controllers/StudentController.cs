using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Models;
using TimeToTeach.WebApi.Models.Requests;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/students")]
[Authorize]
public class StudentController : ApiControllerBase
{
    private readonly IMapper mapper;
    private readonly IStudentService studentService;

    public StudentController(ITeacherService teacherService,
        IMapper mapper,
        IStudentService studentService)
        : base(teacherService)
    {
        this.mapper = mapper;
        this.studentService = studentService;

    }

    [HttpPost]
    public async Task<ActionResult> Create(CreateStudentRequest request)
    {
        var teacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.studentService.CreateStudentAsync(new CreateStudent
        {
            FirstName = request.FirstName,
            LastName = request.LastName,
            TeacherId = teacherProfile.Id
        });

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Student, StudentDto>));
    }

    [HttpGet]
    public async Task<ActionResult> GetList()
    {
        var teacherProfile = await this.GetCurrentTeacherProfileAsync();

        var students = await this.studentService.GetListAsync(teacherProfile.Id);

        return this.Ok(this.mapper.Map<IList<StudentDto>>(students));
    }

    [HttpDelete("{id:guid}")]
    public async Task<ActionResult> Delete([FromRoute] Guid id)
    {
        var teacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.studentService.DeleteAsync(id, teacherProfile.Id);

        return this.GetActionResultFromResult(result);
    }

    [HttpPut("{id:guid}")]
    public async Task<ActionResult> AddClass([FromRoute] Guid id, string className)
    {
        var teacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.studentService.AddClassToStudentAsync(className, id, teacherProfile.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Student, StudentWithClassesDto>));
    }

    [HttpDelete("{id:guid}/classes/{className}")]
    public async Task<ActionResult> RemoveClass([FromRoute] Guid id, string className)
    {
        var teacherProfile = await this.GetCurrentTeacherProfileAsync();

        var result = await this.studentService.RemoveClassFromStudentAsync(className, id, teacherProfile.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Student, StudentWithClassesDto>));
    }
}
