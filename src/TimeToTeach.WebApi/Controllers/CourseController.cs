using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.WebApi.ModelBinder;
using TimeToTeach.WebApi.Models.Dtos.Course;
using TimeToTeach.WebApi.Models.Requests.Course;
using TimeToTeach.WebApi.Models.Requests.Subject;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/courses")]
public class CourseController : ApiControllerBase
{
    private readonly ICourseService courseService;
    private readonly IMapper mapper;

    public CourseController(ICourseService courseService, IMapper mapper)
    {
        this.courseService = courseService;
        this.mapper = mapper;

    }

    [HttpGet("{courseId}")]
    public async Task<ActionResult> Get([ModelBinder(typeof(ShortIdModelBinder))] int courseId)
    {
        var result = await this.courseService.GetCourseAsync(courseId, this.TeacherUser.Id);
        
        return this.GetActionResultFromResult(result.Map(this.mapper.Map<Course, CourseDto>));
    }

    [HttpGet]
    public async Task<ActionResult> GetList()
    {
        var courses = await this.courseService.GetCoursesAsync(this.TeacherUser.Id);

        return this.Ok(this.mapper.Map<List<CourseDto>>(courses));
    }
    
    [HttpGet("list-by-subject")]
    public async Task<ActionResult> GetList(string subjectName)
    {
        var courses = await this.courseService.GetCoursesBySubjectAsync(this.TeacherUser.Id, subjectName);

        return this.Ok(this.mapper.Map<List<CourseDto>>(courses));
    }

    [HttpDelete("{courseId}")]
    public async Task<ActionResult> Delete([ModelBinder(typeof(ShortIdModelBinder))] int courseId)
    {
        await this.courseService.DeleteCourseAsync(this.TeacherUser.Id, courseId);

        return this.NoContent();
    }
    
    [HttpDelete]
    public async Task<ActionResult> Delete(DeleteCourseRequest request)
    {
        await this.courseService.DeleteCourseAsync(this.TeacherUser.Id, request.ClassName, request.SubjectName);

        return this.NoContent();
    }

    [HttpPost]
    public async Task<ActionResult> Create([FromBody] CreateCourseRequest request)
    {
        var result = await this.courseService.CreateCourseAsync(request.ClassId, request.SubjectId, this.TeacherUser.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<CourseDto>));
    }

    [HttpPost("create-multiple-for-one-subject")]
    public async Task<ActionResult> CreateMultipleForOneSubject([FromBody] CreateMultipleCoursesForOneSubjectRequest request)
    {
        var result =
            await this.courseService.CreateCoursesForOneSubjectAsync(request.SubjectId, request.ClassIds,
                this.TeacherUser.Id);

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<List<CourseDto>>));
    }
}
