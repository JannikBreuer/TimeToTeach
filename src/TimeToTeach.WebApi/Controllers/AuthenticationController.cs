using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Infrastructure.Models;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.WebApi.Models;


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
        await this.authenticationService.RegisterUserAsync(request);

        // Since we don't want to return the database model we are just returning the request model.
        return request;
    }

    [HttpPost("login")]
    public async Task<ActionResult> LogIn(UserDto user)
    {
        var isAuthenticated = await this.authenticationService.AuthenticateUserAsync(user);

        if (!isAuthenticated)
        {
            return Unauthorized();
        }

        await this.HttpContext.SignInAsync(
            new ClaimsPrincipal(
                new ClaimsIdentity(
                    new[]
                    {
                        new Claim(ClaimTypes.Email, user.Email)
                    },
                    CookieAuthenticationDefaults.AuthenticationScheme
                )
            ));

        return this.Ok();
    }

    [HttpPost("signout")]
    public async Task<ActionResult> Logout()
    {
        await this.HttpContext.SignOutAsync();

        return Ok();
    }

    [HttpGet("profile")]
    public ActionResult<UserProfileDto> GetProfile()
    {
        if (this.User.Identity?.IsAuthenticated != true)
        {
            return new UserProfileDto { IsAuthenticated = false };
        }

        var email = this.HttpContext.User.Claims.First(x => x.Type == ClaimTypes.Email).Value;

        return Ok(new UserProfileDto
        {
            Email = email,
            IsAuthenticated = true
        });
    }

    [Authorize]
    [HttpGet("test")]
    public ActionResult Test()
    {
        return Ok();
    }
}