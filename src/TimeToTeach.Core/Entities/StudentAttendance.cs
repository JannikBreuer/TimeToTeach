using TimeToTeach.Core.Models.Student;

namespace TimeToTeach.Core.Entities;


// We don't have to inherit from the BaseEntity class
public class StudentAttendance
{
    public int CourseBookEntryId { get; set; }

    public CourseBookEntry CourseBookEntry { get; set; } = null!;
    
    public int StudentId { get; set; }

    public Student Student { get; set; } = null!;
    
    public StudentAttendanceStatus Status { get; set; }
}
