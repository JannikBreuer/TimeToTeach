using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Services;
using TimeToTeach.Infrastructure.Models;

namespace TimeToTeach.Infrastructure.Interfaces.Services;

public interface IAuthenticationService
{
    Task<Result> RegisterUserAsync(UserDto user);

    Task<Result<Teacher>> AuthenticateUserAsync(UserDto user);
}
