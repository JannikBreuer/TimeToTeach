namespace TimeToTeach.Core.Entities;


// We don't have to inherit from the BaseEntity class
public class StudentAttendance
{
    public Guid CourseBookEntryId { get; set; }

    public CourseBookEntry CourseBookEntry { get; set; } = null!;
    
    public Guid StudentId { get; set; }

    public Student Student { get; set; } = null!;
    
    public bool IsPresent { get; set; }
}
