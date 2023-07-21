namespace TimeToTeach.Core.Entities;

public class SchoolHour : BaseEntity
{
    // Key: SchoolHour + Day
    public DateOnly Date { get; set; }
    
    public int Hour { get; set; }
    
    public Guid SubjectId { get; set; }

    public Subject Subject { get; set; } = null!;
    
    public Guid ClassId { get; set; }

    public Class Class { get; set; } = null!;

    public string Title { get; set; } = null!;
    
    public Homework? Homework { get; set; }
}
