namespace TimeToTeach.Core.Entities;

public class Grade : BaseEntity
{
    public string Number { get; set; }

    public Student Student { get; set; }

    public Guid StudentId { get; set; }

    public Guid SubjectId { get; set; }

    public Subject Subject { get; set; }

    public Class Class { get; set; }

    public Guid ClassId { get; set; }
}
