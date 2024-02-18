using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models.CourseBook;
using TimeToTeach.Core.Models.Homework;
using TimeToTeach.WebApi.ModelBinder;
using TimeToTeach.WebApi.Models.Dtos.CourseBook;
using TimeToTeach.WebApi.Models.Requests.CourseBook;
using StudentAttendance = TimeToTeach.Core.Models.CourseBook.StudentAttendance;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/courses/{courseId}/coursebook/entries")]
public class CourseBookEntriesController : ApiControllerBase
{
    private readonly ICourseBookEntryService courseBookEntryService;
    private readonly IMapper mapper;

    public CourseBookEntriesController(ICourseBookEntryService courseBookEntryService, IMapper mapper)
    {
        this.courseBookEntryService = courseBookEntryService;
        this.mapper = mapper;
    }

    [HttpPatch("test")]
    public ActionResult Test(IFormFile file)
    {
        return Ok();
    }

    [HttpGet]
    public async Task<ActionResult> GetAllCourseBookEntries([ModelBinder(typeof(ShortIdModelBinder))] int courseId)
    {
        var allCourseBookEntries = await this.courseBookEntryService.GetAllCourseBookEntriesAsync(courseId, this.TeacherUser.Id);

        return this.Ok(this.mapper.Map<List<CourseBookEntryInfoDto>>(allCourseBookEntries));
    }
    
    [HttpGet("{id}")]
    public async Task<ActionResult> GetCourseBookEntry([ModelBinder(typeof(ShortIdModelBinder))] int id)
    {
        var courseBookEntry = await this.courseBookEntryService.FindAsync(this.TeacherUser.Id, id);

        if (courseBookEntry is null)
        {
            return this.NotFound();
        }

        return this.Ok(this.mapper.Map<CourseBookEntryDto>(courseBookEntry));
    }

    [HttpPatch("{id}")]
    public async Task<ActionResult> UpdateCourseBookEntry([ModelBinder(typeof(ShortIdModelBinder))] int id, [FromForm]UpdateCourseBookEntryRequest request)
    {
        var result = await this.courseBookEntryService
            .UpdateAsync(new UpdateCourseBookEntry(id, request.Title, this.TeacherUser.Id, request.Notes,
                this.mapper.Map<List<UpdatedPlannedHomework>>(request.PlannedHomeworks), this.mapper.Map<List<NewPlannedHomework>>(request.NewPlannedHomeworks), this.mapper.Map<List<DueHomework>>(request.DueHomeworks), this.mapper.Map<List<StudentAttendance>>(request.StudentAttendances)));

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<CourseBookEntryModel, CourseBookEntryDto>));
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteCourseBookEntry([ModelBinder(typeof(ShortIdModelBinder))] int id)
    {
        await this.courseBookEntryService.DeleteAsync(id, this.TeacherUser.Id);

        return this.NoContent();
    }

    [HttpPost]
    public async Task<ActionResult> CreateCourseBookEntry([ModelBinder(typeof(ShortIdModelBinder))] int courseId, CreateCourseBookEntryRequest request)
    {
        var result = await this.courseBookEntryService
            .CreateAsync(new CreateCourseBookEntry(this.TeacherUser.Id, courseId, request.Date, request.Hour,
                request.Notes, request.Title, this.mapper.Map<List<NewPlannedHomework>>(request.NewPlannedHomeworks), this.mapper.Map<List<StudentAttendance>>(request.StudentAttendances), this.mapper.Map<List<DueHomework>>(request.DueHomeworks)));

        return this.GetActionResultFromResult(result.Map(this.mapper.Map<CourseBookEntryModel, CourseBookEntryDto>));
    }
}