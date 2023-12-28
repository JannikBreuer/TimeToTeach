using TimeToTeach.Core.Models.Student;

namespace TimeToTeach.Core.Models.CourseBook;

public class StudentAttendance(int studentId, StudentAttendanceStatus status)
{
    public int StudentId { get; set; } = studentId;

    public StudentAttendanceStatus Status { get; set; } = status;
}
