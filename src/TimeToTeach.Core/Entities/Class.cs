namespace TimeToTeach.Core.Entities;

public class Class : BaseEntity
{
    public string Name { get; set; }

    public IList<Student> Students { get; set; }

    // It was a business decision that one class always belongs to one subject, so the teacher can manage his things better.
    public Guid SubjectId { get; set; }

    public Subject Subject { get; set; }

    public IList<Grade> Grades { get; set; }
}
