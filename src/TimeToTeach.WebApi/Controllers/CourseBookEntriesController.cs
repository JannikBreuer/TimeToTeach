using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models.CourseBook;
using TimeToTeach.WebApi.Models.Requests.CourseBook;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/courses/{courseId}/coursebook/entries")]
public class CourseBookEntriesController : ApiControllerBase
{
    private readonly ICourseBookEntryService courseBookEntryService;

    public CourseBookEntriesController(ICourseBookEntryService courseBookEntryService)
    {
        this.courseBookEntryService = courseBookEntryService;
    }

    [HttpGet]
    public async Task<ActionResult> GetAllCourseBookEntries(Guid courseId)
    {
        var allCourseBookEntries = await this.courseBookEntryService.GetAllCourseBookEntriesAsync(courseId);

        return this.Ok(allCourseBookEntries);
    }
    
    [HttpGet("{id}")]
    public async Task<ActionResult> GetCourseBookEntry(Guid id)
    {
        var courseBookEntry = await this.courseBookEntryService.FindAsync(this.TeacherUser.Id, id);

        if (courseBookEntry is null)
        {
            return this.NotFound();
        }

        return this.Ok(courseBookEntry);
    }

    [HttpPatch("{id}")]
    public async Task<ActionResult> UpdateCourseBookEntry(Guid id, UpdateCourseBookEntryRequest request)
    {
        var result = await this.courseBookEntryService
            .UpdateAsync(new UpdateCourseBookEntry(id, request.Title, this.TeacherUser.Id, request.Notes,
                request.PlannedHomeworks, request.DueHomeworks, request.StudentAttendances));

        return this.GetActionResultFromResult(result);
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteCourseBookEntry(Guid id)
    {
        await this.courseBookEntryService.DeleteAsync(id, this.TeacherUser.Id);

        return this.NoContent();
    }

    [HttpPost]
    public async Task<ActionResult> CreateCourseBookEntry(Guid courseId, CreateCourseBookEntryRequest request)
    {
        var result = await this.courseBookEntryService
            .CreateAsync(new CreateCourseBookEntry(this.TeacherUser.Id, courseId, request.Date, request.Hour,
                request.Notes, request.Title, request.PlannedHomeworks, request.StudentAttendances, request.DueHomeworks));

        return this.GetActionResultFromResult(result);
    }
}