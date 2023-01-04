using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Infrastructure.Models;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;


namespace TimeToTeach.WebApi.Controllers;

[ApiController]
[Route("api/authentication")]
public class AuthController : ControllerBase
{
    private readonly Infrastructure.Interfaces.Services.IAuthenticationService authenticationService;

    public AuthController(Infrastructure.Interfaces.Services.IAuthenticationService authenticationService)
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
    public async Task<ActionResult> LogIn(UserDto request)
    {
        var isAuthenticated = await this.authenticationService.AuthenticateUserAsync(request);

        if (!isAuthenticated)
        {
            // Todo: Check if returning unauthorized is correct
            return Unauthorized();
        }

        await this.HttpContext.SignInAsync(
            new ClaimsPrincipal(
                new ClaimsIdentity(
                    new[]
                    {
                        new Claim(ClaimTypes.Email, request.Email)
                    },
                    CookieAuthenticationDefaults.AuthenticationScheme
                )
            ));

        return this.Ok();
    }

    [HttpPost("signout")]
    public async Task<ActionResult> SignOut()
    {
        await this.HttpContext.SignOutAsync();

        return Ok();
    }

    [Authorize]
    [HttpGet("test")]
    public ActionResult Test()
    {
        return Ok();
    }
}