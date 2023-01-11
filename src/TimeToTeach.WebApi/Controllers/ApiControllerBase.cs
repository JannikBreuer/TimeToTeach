using System.Security.Claims;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Services;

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
}
