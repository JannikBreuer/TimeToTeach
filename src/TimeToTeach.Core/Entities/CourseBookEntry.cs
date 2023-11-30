namespace TimeToTeach.Core.Entities;

public class CourseBookEntry : BaseEntity
{
    // Key: SchoolHour + Day - Since we have a default key we just add a unique index
    public DateOnly Date { get; set; }
    
    public int Hour { get; set; }
    
    public Guid CourseId { get; set; }

    public Course Course { get; set; } = null!;
        
    public string Title { get; set; } = null!;
    
    public string? Notes { get; set; }

    /// <summary>
    /// The homeworks which where created with this CourseBookEntry
    /// </summary>
    public List<Homework> PlannedHomeworks { get; set; } = null!;
    
    public List<StudentAttendance> StudentAttendances { get; set; } = null!;
}
