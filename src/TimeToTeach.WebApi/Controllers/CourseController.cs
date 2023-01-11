
using Microsoft.AspNetCore.Components;
using TimeToTeach.Core.Interfaces.Services;

namespace TimeToTeach.WebApi.Controllers;

[Route("api/courses")]
public class CourseController : ApiControllerBase
{
    public CourseController(ITeacherService teacherService)
     : base(teacherService)
    {

    }

}
