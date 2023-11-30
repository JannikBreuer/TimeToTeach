using Microsoft.AspNetCore.Mvc;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/courses/{courseId}/coursebook")]
public class CourseBookController : ApiControllerBase
{
    public CourseBookController()
    {
        
    }

    [HttpGet]
    public async Task<ActionResult> Get()
    {
        
    }
}