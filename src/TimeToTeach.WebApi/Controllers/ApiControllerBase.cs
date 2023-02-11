using System.Security.Claims;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Services;

namespace TimeToTeach.WebApi.Controllers;

[ApiController]
public abstract class ApiControllerBase : ControllerBase
{
    private readonly ITeacherService teacherService;

    public ApiControllerBase(ITeacherService teacherService)
    {
        this.teacherService = teacherService;
    }

    protected async Task<Teacher> GetCurrentTeacherProfileAsync()
    {
        // Todo: Implement a better way to receive the email of the logged in user or the user id.
        var email = this.HttpContext.User.Claims.First(x => x.Type == ClaimTypes.Email).Value;

        return await this.teacherService.GetByEmailAsync(email);
    }

    protected ActionResult GetActionResultFromResult<T>(Result<T> result)
    {
        return this.GetActionResult(result.ErrorMessage, result.Status, result.Value);
    }

    protected ActionResult GetActionResultFromResult(Result result)
    {
        return this.GetActionResult(result.ErrorMessage, result.Status, null);
    }

    private ActionResult GetActionResult(string errorMessage, ResultStatus status, object value)
    {
        switch (status)
        {
            case ResultStatus.Conflict:
                return this.Conflict(errorMessage);
            case ResultStatus.Forbidden:
                return this.Forbid(errorMessage);
            case ResultStatus.Invalid:
                return this.BadRequest(errorMessage);
            case ResultStatus.NotFound:
                return this.NotFound(errorMessage);
            case ResultStatus.Unauthorized:
                return this.Unauthorized(errorMessage);
            case ResultStatus.Ok:
            {
                if (value != null)
                {
                    return this.Ok(value);
                }

                return this.NoContent();
            }
            default:
            {
                // Todo: Define a better exception type.
                throw new Exception($"The ResultStatus '{status}' is unknown and not handled!");
            }
        }
    }
}
