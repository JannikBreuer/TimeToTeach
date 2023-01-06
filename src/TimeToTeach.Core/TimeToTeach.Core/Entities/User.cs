namespace TimeToTeach.Core.Entities;

public class User : BaseEntity
{
    public string Email { get; set; }

    public byte[] PasswordHash { get; set; }

    public byte[] PasswordSalt { get; set; }

    public List<Subject> Subjects { get; set; }
}
