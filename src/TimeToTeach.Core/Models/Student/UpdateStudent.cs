
namespace TimeToTeach.Core.Models.Student;

public class UpdateStudent : StudentModel
{
    public int StudentId { get; set; }

    public int TeacherId { get; set; }

    public UpdateStudent(string firstName, string lastName, List<string> classNames, int studentId, int teacherId) : base(lastName, firstName, classNames)
    {
        this.StudentId = studentId;
        this.TeacherId = teacherId;
    }
}
