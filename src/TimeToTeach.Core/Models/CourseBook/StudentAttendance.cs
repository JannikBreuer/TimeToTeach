namespace TimeToTeach.Core.Models.CourseBook;

public class StudentAttendance(int studentId, bool isPresent)
{
    public int StudentId { get; set; } = studentId;

    public bool IsPresent { get; set; } = isPresent;
}
