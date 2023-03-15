using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Infrastructure.Models;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.WebApi.Models;
using TimeToTeach.WebApi.Models.Dtos;


namespace TimeToTeach.WebApi.Controllers;

[Route("api/authentication")]
public class AuthController : ApiControllerBase
{
    private readonly Infrastructure.Interfaces.Services.IAuthenticationService authenticationService;

    public AuthController(Infrastructure.Interfaces.Services.IAuthenticationService authenticationService,
        ITeacherService teacherService)
        : base(teacherService)
    {
        this.authenticationService = authenticationService;
    }

    [HttpPost("register")]
    public async Task<ActionResult<UserDto>> Register(UserDto request)
    {
        var result = await this.authenticationService.RegisterUserAsync(request);

        return this.GetActionResultFromResult(result);
    }

    [HttpPost("login")]
    public async Task<ActionResult> LogIn(UserDto user)
    {
        var result = await this.authenticationService.AuthenticateUserAsync(user);

        if (!result.IsSuccess)
        {
            return this.Unauthorized();
        }

        await this.HttpContext.SignInAsync(
            new ClaimsPrincipal(
                new ClaimsIdentity(
                    new[]
                    {
                        new Claim(ClaimTypes.Email, user.Email),
                        new Claim(ClaimTypes.Sid, result.Value.Id.ToString())
                    },
                    CookieAuthenticationDefaults.AuthenticationScheme
                )
            ));

        return this.Ok(new UserProfileDto
        {
            IsAuthenticated = true,
            Email = result.Value.Email
        });
    }

    [HttpPost("signout")]
    public async Task<ActionResult> Logout()
    {
        await this.HttpContext.SignOutAsync();

        return this.Ok();
    }

    [HttpGet("profile")]
    public ActionResult<UserProfileDto> GetProfile()
    {
        if (this.User.Identity?.IsAuthenticated != true)
        {
            return new UserProfileDto { IsAuthenticated = false };
        }

        var email = this.HttpContext.User.Claims.First(x => x.Type == ClaimTypes.Email).Value;

        return this.Ok(new UserProfileDto
        {
            Email = email,
            IsAuthenticated = true
        });
    }
}