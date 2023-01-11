namespace TimeToTeach.Core.Entities;

public class IdentityUser : BaseEntity
{
    public string Email { get; set; }

    public byte[] PasswordHash { get; set; }

    public byte[] PasswordSalt { get; set; }

    public Guid TeacherId { get; set; }
    public Teacher Teacher { get; set; }
}
