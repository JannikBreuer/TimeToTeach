using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Models.Dtos.Student;
using TimeToTeach.WebApi.Models.Requests;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/students")]
[Authorize]
public class StudentController : ApiControllerBase
{
    private readonly IMapper mapper;
    private readonly IStudentService studentService;

    public StudentController(
        IMapper mapper,
        IStudentService studentService)
    {
        this.mapper = mapper;
        this.studentService = studentService;
    }

    [HttpPost]
    public async Task<ActionResult> Create(CreateOrUpdateStudentRequest request)
    {
        var result = await this.studentService.CreateStudentAsync(new CreateStudent
        {
            FirstName = request.FirstName,
            LastName = request.LastName,
            TeacherId = this.TeacherUser.Id,
            ClassNames = request.RelatedClassNames
        });

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Student, StudentWithClassNamesDto>));
    }

    [HttpPatch("{id:guid}")]
    public async Task<ActionResult> Update([FromRoute] Guid id, CreateOrUpdateStudentRequest request)
    {
        var result = await this.studentService.UpdateStudentAsync(new UpdateStudent
        {
            Classes = request.RelatedClassNames,
            FirstName = request.FirstName,
            LastName = request.LastName,
            TeacherId = this.TeacherUser.Id,
            StudentId = id
        });

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Student, StudentWithClassNamesDto>));
    }

    [HttpGet]
    public async Task<ActionResult> GetList()
    {
        var students = await this.studentService.GetListIncludeClassesAsync(this.TeacherUser.Id);

        return this.Ok(this.mapper.Map<IList<StudentWithClassNamesDto>>(students));
    }

    [HttpGet]
    public async Task<ActionResult> GetListByClassName(string className)
    {
        var students = await this.studentService.GetListByClassNameAsync(className, this.TeacherUser.Id);

        return this.Ok(this.mapper.Map<IList<StudentDto>>(students));
    }

    [HttpDelete("{id:guid}")]
    public async Task<ActionResult> Delete([FromRoute] Guid id)
    {
        var result = await this.studentService.DeleteAsync(id, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result);
    }

    [HttpDelete]
    public async Task<ActionResult> DeleteRange(List<Guid> ids)
    {
        var result = await this.studentService.DeleteRangeAsync(ids, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result);
    }

    [HttpPut("{id:guid}")]
    public async Task<ActionResult> AddClass([FromRoute] Guid id, string className)
    {
        var result = await this.studentService.AddClassToStudentAsync(className, id, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Student, StudentWithClassNamesDto>));
    }

    [HttpDelete("{id:guid}/classes/{className}")]
    public async Task<ActionResult> RemoveClass([FromRoute] Guid id, string className)
    {
        var result = await this.studentService.RemoveClassFromStudentAsync(className, id, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Student, StudentWithClassNamesDto>));
    }
}
