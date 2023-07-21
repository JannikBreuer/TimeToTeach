namespace TimeToTeach.Core.Entities;

public class Homework : BaseEntity
{
    public Guid SchoolHourId { get; set; }

    public SchoolHour SchoolHour { get; set; } = null!;
    
    public Guid SubjectId { get; set; }
    
    public Guid ClassId { get; set; }
    
    public string Title { get; set; } = null!;
    
    public List<Student> Students { get; set; } = null!;
}
