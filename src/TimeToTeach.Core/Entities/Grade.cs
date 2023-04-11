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
    
    public string GradeFieldId { get; set; }

    public float GradeNumber { get; set; }

    public GradeType Type { get; set; }
}
