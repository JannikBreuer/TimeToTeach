using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Interfaces.Services;

namespace TimeToTeach.WebApi.Controllers
{
    [Route("api/courses/{courseId}/homeworks")]
    public class HomeworkController(IHomeworkService homeworkService) : ApiControllerBase
    {
        private readonly IHomeworkService homeworkService = homeworkService;

        [HttpGet("duehomeworks")]
        public async Task<ActionResult> GetDueHomeworks(Guid courseId, int hour, DateOnly date)
        {   
            return this.Ok(await homeworkService.GetDueHomeworksAsync(courseId, date, hour, true));
        }
    }
}
