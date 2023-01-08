using System.Security.Cryptography;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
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

    public async Task RegisterUserAsync(UserDto user)
    {
        var encryptedPassword = this.GetEncryptPassword(user.Password);

        await this.unitOfWork.IdentityUserRepository.AddAsync(new IdentityUser
        {
            Email = user.Email,
            PasswordHash = encryptedPassword.PasswordHash,
            PasswordSalt = encryptedPassword.PasswordSalt,
            UserProfile = new UserProfile
            {
                Email = user.Email,
            }
        });

        await this.unitOfWork.SaveChanges();
    }

    public async Task<bool> AuthenticateUserAsync(UserDto user)
    {
        var dbUser = await this.unitOfWork.IdentityUserRepository.FindByEmailAsync(user.Email);

        if (dbUser == null)
        {
            return false;
        }

        this.GetEncryptPassword(user.Password);

        return this.VerifyPassword(user.Password, dbUser.PasswordHash, dbUser.PasswordSalt);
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
