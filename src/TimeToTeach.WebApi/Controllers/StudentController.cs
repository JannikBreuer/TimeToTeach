using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Student;
using TimeToTeach.WebApi.ModelBinder;
using TimeToTeach.WebApi.Models.Dtos.Student;
using TimeToTeach.WebApi.Models.Requests.Student;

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

    [HttpPost("import")]
    public async Task<ActionResult> Import(ImportStudentsRequest request)
    {
        var result = await this.studentService.ImportStudents(new ImportStudents(request.ClassNames, request.Students.Select(x => new StudentModel(x.LastName, x.FirstName, x.RelatedClassNames)).ToList(), this.TeacherUser.Id));

        return this.GetActionResultFromResult(result);
    }

    [HttpPost]
    public async Task<ActionResult> Create(CreateOrUpdateStudentRequest request)
    {
        var result = await this.studentService.CreateStudentAsync(new CreateStudent(request.FirstName, request.LastName, this.TeacherUser.Id, request.RelatedClassNames));

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Student, StudentWithClassNamesDto>));
    }

    [HttpPatch("{id}")]
    public async Task<ActionResult> Update([ModelBinder(typeof(ShortIdModelBinder))] [FromRoute] int id, CreateOrUpdateStudentRequest request)
    {
        var result = await this.studentService.UpdateStudentAsync(new UpdateStudent(request.FirstName, request.LastName, request.RelatedClassNames, id, this.TeacherUser.Id));

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Student, StudentWithClassNamesDto>));
    }

    [HttpGet("{id}")]
    public async Task<ActionResult> GetStudent([ModelBinder(typeof(ShortIdModelBinder))] int id)
    {
        var result = await this.studentService.GetStudentAsync(id, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Student, Models.Dtos.Student.StudentDto>));
    }

    [HttpGet("{id}/attendanceStatistics/courses/{courseId}")]
    public async Task<ActionResult> GetStudentAttendanceStatistic([ModelBinder(typeof(ShortIdModelBinder))] int id, [ModelBinder(typeof(ShortIdModelBinder))] int courseId, [FromQuery] DateOnly from, [FromQuery] DateOnly to)
    {
        var result = await this.studentService.GetAttendanceStatisticAsync(id, courseId, this.TeacherUser.Id, from, to);

        return this.GetActionResultFromResult(result);
    }
    
    [HttpGet]
    public async Task<ActionResult> GetList()
    {
        var students = await this.studentService.GetListIncludeClassesAsync(this.TeacherUser.Id);

        return this.Ok(this.mapper.Map<IList<StudentWithClassNamesDto>>(students));
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete([ModelBinder(typeof(ShortIdModelBinder))] [FromRoute] int id)
    {
        await this.studentService.DeleteAsync(id, this.TeacherUser.Id);

        return this.NoContent();
    }

    [HttpDelete]
    public async Task<ActionResult> DeleteRange(List<int> ids)
    {
        var result = await this.studentService.DeleteRangeAsync(ids, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult> AddClass([ModelBinder(typeof(ShortIdModelBinder))] [FromRoute] int id, string className)
    {
        var result = await this.studentService.AddClassToStudentAsync(className, id, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Student, StudentWithClassNamesDto>));
    }

    [HttpDelete("{id}/classes/{className}")]
    public async Task<ActionResult> RemoveClass([ModelBinder(typeof(ShortIdModelBinder))] [FromRoute] int id, string className)
    {
        var result = await this.studentService.RemoveClassFromStudentAsync(className, id, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Student, StudentWithClassNamesDto>));
    }
}
