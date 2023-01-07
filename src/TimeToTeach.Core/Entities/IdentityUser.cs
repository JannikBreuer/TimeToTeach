namespace TimeToTeach.Core.Entities;

public class IdentityUser : BaseEntity
{
    public string Email { get; set; }

    public byte[] PasswordHash { get; set; }

    public byte[] PasswordSalt { get; set; }
    
    public Guid UserProfileId { get; set; }
    
    public UserProfile UserProfile { get; set; }
}
