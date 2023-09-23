namespace TimeToTeach.Core.Entities;

public class Student : BaseEntity
{
    public string FirstName { get; set; } = null!;

    public string LastName { get; set; } = null!;

    public List<Class> Classes { get; set; } = null!;

    public Guid TeacherId { get; set; }

    public Teacher Teacher { get; set; } = null!;

    public List<Grade> Grades { get; set; } = null!;

    public List<StudentHomework> StudentHomeworks { get; set; } = null!;

    public List<StudentAttendance> StudentAttendances { get; set; } = null!;
}
