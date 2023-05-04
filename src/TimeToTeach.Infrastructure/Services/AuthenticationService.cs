using System.Security.Cryptography;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Services;
using TimeToTeach.Infrastructure.Interfaces.Services;
using TimeToTeach.Infrastructure.Models;

namespace TimeToTeach.Infrastructure.Services;

public class AuthenticationService : IAuthenticationService
{
    private readonly IUnitOfWork unitOfWork;

    public AuthenticationService(IUnitOfWork unitOfWork)
    {
        this.unitOfWork = unitOfWork;
    }

    public async Task<Result> RegisterUserAsync(UserDto user)
    {
        if (await this.unitOfWork.IdentityUserRepository.AnyAsync(x => x.Email == user.Email))
        {
            return Result.Conflict("The email address you have entered is already registered. Please enter a different email address.");
        }

        var encryptedPassword = this.GetEncryptPassword(user.Password);

        var newIdentityUser = new IdentityUser
        {
            Email = user.Email,
            PasswordHash = encryptedPassword.PasswordHash,
            PasswordSalt = encryptedPassword.PasswordSalt,
            Id = Guid.NewGuid()
        };

        newIdentityUser.Teacher = new Teacher
        {
            IdentityUserId = newIdentityUser.Id,
            Email = newIdentityUser.Email
        };

        await this.unitOfWork.IdentityUserRepository.AddAsync(newIdentityUser);

        await this.unitOfWork.SaveChangesAsync();

        return Result.Success();
    }

    public async Task<Result<Teacher>> AuthenticateUserAsync(UserDto user)
    {
        var identityUser = await this.unitOfWork.IdentityUserRepository.FindByEmailIncludeTeacherProfileAsync(user.Email);

        if (identityUser == null)
        {
            return new Result<Teacher>(ResultStatus.Unauthorized, "Email or password wrong.");
        }

        this.GetEncryptPassword(user.Password);

        if (this.VerifyPassword(user.Password, identityUser.PasswordHash, identityUser.PasswordSalt))
        {
            return new Result<Teacher>(identityUser.Teacher);
        }

        return new Result<Teacher>(ResultStatus.Unauthorized, "Email or password wrong.");
    }

    private bool VerifyPassword(string password, byte[] passwordHash, byte[] passwordSalt)
    {
        using var hmac = new HMACSHA512(passwordSalt);

        var computedHash = hmac.ComputeHash(System.Text.Encoding.UTF8.GetBytes((password)));
        return computedHash.SequenceEqual(passwordHash);
    }

    private EncryptedPassword GetEncryptPassword(string password)
    {
        using var hmac = new HMACSHA512();

        return new EncryptedPassword
        {
            PasswordSalt = hmac.Key,
            PasswordHash = hmac.ComputeHash(System.Text.Encoding.UTF8.GetBytes(password))
        };
    }
}
