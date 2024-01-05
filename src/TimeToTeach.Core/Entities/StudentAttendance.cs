using TimeToTeach.Core.Models.Student;

namespace TimeToTeach.Core.Entities;

public class StudentAttendance : BaseEntity
{
    public int CourseBookEntryId { get; set; }

    public CourseBookEntry CourseBookEntry { get; set; } = null!;
    
    public int StudentId { get; set; }

    public Student Student { get; set; } = null!;
    
    public StudentAttendanceStatus Status { get; set; }
}
