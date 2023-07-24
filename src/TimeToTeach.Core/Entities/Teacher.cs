namespace TimeToTeach.Core.Entities;

/// <summary>
/// The user profile.
/// </summary>
public class Teacher : BaseEntity
{
    public string Email { get; set; } = null!;

    public Guid IdentityUserId { get; set; }

    public IdentityUser IdentityUser { get; set; } = null!;

    public List<Subject> Subjects { get; set; } = null!;

    public List<Course> Courses { get; set; } = null!;
    
    public List<Student> Students { get; set; } = null!;
}
