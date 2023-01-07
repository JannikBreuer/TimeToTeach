namespace TimeToTeach.Core.Entities;

public class UserProfile : BaseEntity
{
    public string Email { get; set; }
    
    public List<Subject> Subjects { get; set; }
    
    public List<Student> Students { get; set; }
    public IdentityUser  IdentityUser { get; set; }
}
