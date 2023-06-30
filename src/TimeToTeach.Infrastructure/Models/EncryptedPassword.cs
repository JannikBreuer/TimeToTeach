namespace TimeToTeach.Infrastructure.Models;

public class EncryptedPassword
{
    public byte[] PasswordHash { get; set; } = null!;

    public byte[] PasswordSalt { get; set; } = null!;
}
