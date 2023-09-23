namespace TimeToTeach.Core.Entities;

public class SchoolHour : BaseEntity
{
    // Key: SchoolHour + Day
    public DateOnly Date { get; set; }
    
    public int Hour { get; set; }
    
    public Guid CourseId { get; set; }

    public Course Course { get; set; } = null!;
        
    public string Title { get; set; } = null!;
    
    public Homework? Homework { get; set; }

    public List<StudentAttendance> StudentAttendances { get; set; } = null!;
}
