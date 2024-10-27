using TimeToTeach.Core.Models.Student;

namespace TimeToTeach.Core.Models;

public class CreateStudent : StudentModel
{
    public int TeacherId { get; set; }

    public CreateStudent(string firstName, string lastName, int teacherId, List<string> classNames) : base(lastName, firstName, classNames)
    {
        this.TeacherId = teacherId;
    }
}