namespace TimeToTeach.Infrastructure.Models;

public class EncryptedPassword
{
    public byte[] PasswordHash { get; set; }

    public byte[] PasswordSalt { get; set; }
}
