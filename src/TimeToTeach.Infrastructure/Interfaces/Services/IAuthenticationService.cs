using TimeToTeach.Infrastructure.Models;

namespace TimeToTeach.Infrastructure.Interfaces.Services;

public interface IAuthenticationService
{
    Task RegisterUserAsync(UserDto user);

    Task<bool> AuthenticateUserAsync(UserDto user);
}
