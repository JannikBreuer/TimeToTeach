using System.Security.Claims;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using TimeToTeach.Infrastructure.Interfaces.Services;
using TimeToTeach.Infrastructure.Models;

namespace TimeToTeach.WebApi.Controllers;

[ApiController]
[Route("api/authentication")]
public class AuthController : ControllerBase
{
    private readonly IAuthenticationService authenticationService;

    public AuthController(IAuthenticationService authenticationService)
    {
        this.authenticationService = authenticationService;
    }

    [HttpPost]
    public async Task<ActionResult<UserDto>> Register(UserDto request)
    {
        await this.authenticationService.RegisterUserAsync(request);

        // Since we don't want to return the database model we are just returning the request model.
        return request;
    }

    [HttpPost]
    public async Task<ActionResult> LogIn(UserDto request)
    {
        var result = await this.authenticationService.AuthenticateUserAsync(request);

        if (result)
        {

            return
        }
    }


    private string CreateToken(UserDto user)
    {
        List<Claim> claims = new List<Claim>()
        {
            new Claim(ClaimTypes.Name, user.UserName)
        };

        var key = new SymmetricSecurityKey(System.Text.Encoding.UTF8.GetBytes())
    }
}
