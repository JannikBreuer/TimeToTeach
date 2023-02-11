namespace TimeToTeach.Core.Entities;

public class Class : BaseEntity
{
    public string Name { get; set; }

    public IList<Student> Students { get; set; }

    public IList<Subject> Subjects { get; set; }

    public IList<Grade> Grades { get; set; }

    public Guid TeacherId { get; set; }

    public Teacher Teacher { get; set; }
}
