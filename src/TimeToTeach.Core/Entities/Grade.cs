using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Entities;

public class Grade : BaseEntity
{
    public Student Student { get; set; }

    public Guid StudentId { get; set; }

    public Guid SubjectId { get; set; }

    public Subject Subject { get; set; }

    public Class Class { get; set; }

    public Guid ClassId { get; set; }

    // A grade number can also be nullable because in some cases a teacher just wants to
    // create a place holder for some students and fill in the grade at later date/time.
    public float? GradeNumber { get; set; }

    public GradeType Type { get; set; }
}
