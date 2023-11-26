namespace TimeToTeach.Core.Entities;

public class ClassBookEntry : BaseEntity
{
    // Key: SchoolHour + Day - Since we have a default key we just add a unique index
    public DateOnly Date { get; set; }
    
    public int Hour { get; set; }
    
    public Guid CourseId { get; set; }

    public Course Course { get; set; } = null!;
        
    public string Title { get; set; } = null!;
    
    public string? Notes { get; set; }

    public List<Homework> UpcomingHomeworks { get; set; } = null!;

    public List<Homework> NewHomeworks { get; set; } = null!;
    
    public List<StudentAttendance> StudentAttendances { get; set; } = null!;
}
