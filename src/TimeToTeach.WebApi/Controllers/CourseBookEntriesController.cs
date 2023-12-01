using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Interfaces.Services;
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

    [HttpGet("entry")]
    public async Task<ActionResult> GetCourseBookEntry(Guid courseId, GetCourseBookEntryRequest request)
    {
        var courseBookEntry = await this.courseBookEntryService.FindAsync(this.TeacherUser.Id, courseId, request.Hour, request.Date);

        if (courseBookEntry is null)
        {
            return this.NotFound();
        }

        return this.Ok(courseBookEntry);
    }

    [HttpPatch]
    public async Task<ActionResult> UpdateCourseBookEntry()
    {
        
    }

    [HttpDelete]
    public async Task<ActionResult> DeleteCourseBookEntry()
    {
        
    }

    [HttpPost]
    public async Task<ActionResult> CreateCourseBookEntry()
    {
        
    }
}