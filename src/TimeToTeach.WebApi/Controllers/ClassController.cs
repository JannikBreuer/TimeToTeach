using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Class;
using TimeToTeach.WebApi.Models.Dtos.Class;
using TimeToTeach.WebApi.Models.Dtos.Student;
using TimeToTeach.WebApi.Models.Requests.Class;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/classes")]
[Authorize]
public class ClassController : ApiControllerBase
{
    private readonly IClassService classService;
    private readonly IMapper mapper;

    public ClassController(
        IClassService classService,
        IMapper mapper)
    {
        this.classService = classService;
        this.mapper = mapper;
    }

    public void Test(IFormFile  test)
    {
        
    }
    
    [HttpPost]
    public async Task<ActionResult> Create(CreateClassRequest request)
    {
        var result = await this.classService.CreateAsync(request.Name, this.TeacherUser.Id, request.SubjectNames, this.mapper.Map<IList<GradeWeightModel>>(request.GradeWeights), request.StudentIds);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Class, ClassWithStudentsAndWeightsDto>));
    }

    [HttpGet]
    public async Task<ActionResult> GetList()
    {
        var result = await this.classService.GetList(this.TeacherUser.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<IList<Class>, IList<ClassDto>>));
    }

    [HttpGet("{name}")]
    public async Task<ActionResult> GetByName(string name)
    {
        var result = await this.classService.GetByNameAsync(name, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Class, ClassDto>));
    }

    [HttpDelete("{name}")]
    public async Task<ActionResult> Delete([FromRoute] string name)
    {
        await this.classService.DeleteAsync(name, this.TeacherUser.Id);

        return this.NoContent();
    }

    [HttpPatch("{name}")]
    public async Task<ActionResult> Update([FromRoute] string name , UpdateClassRequest request)
    {
        var gradeWeights = request.GradeWeights.Select(x => new GradeWeightModel(x.Type, x.Percent)).ToList();
        
        var result = await this.classService.UpdateClassAsync(new UpdateClass(request.NewName, name, request.StudentIds, this.TeacherUser.Id, gradeWeights));

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Class, ClassWithStudentsAndWeightsDto>));
    }

    [HttpGet("{name}/students")]
    public async Task<ActionResult> GetStudentsFromClass(string name)
    {
        var result = await this.classService.GetStudentsFromClass(name, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<IList<Student>, IList<StudentDto>>));
    }
}
