using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.WebApi.Models.Requests;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/courses/{courseId}/school-hours")]
[Authorize]
public class SchoolHourController : ApiControllerBase
{
    public SchoolHourController()
    {
            
    }
    
    // [HttpGet]
    // public async Task<ActionResult> GetSchoolHours(Guid courseId, GetSchoolHoursRequest filter)
    // {
    //     
    // }
}
