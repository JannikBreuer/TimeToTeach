namespace TimeToTeach.Core.Entities;

/// <summary>
/// The user profile.
/// </summary>
public class Teacher : BaseEntity
{
    public string Email { get; set; }

    public List<Subject> Subjects { get; set; }

    public List<Student> Students { get; set; }

    public Guid IdentityUserId { get; set; }

    public IdentityUser  IdentityUser { get; set; }
}
