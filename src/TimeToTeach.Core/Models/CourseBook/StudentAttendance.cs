namespace TimeToTeach.Core.Models.CourseBook;

public class StudentAttendance(Guid studentId, bool isPresent)
{
    public Guid StudentId { get; set; } = studentId;

    public bool IsPresent { get; set; } = isPresent;
}
