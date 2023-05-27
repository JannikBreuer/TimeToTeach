using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Entities;

public class Grade : BaseEntity
{
    public Student Student { get; set; }

    public Guid StudentId { get; set; }

    public Guid SubjectId { get; set; }
    
    public Guid ClassId { get; set; }
    
    public int GradePoints { get; set; }

    public string Comment { get; set; }

    public GradeType Type { get; set; }
}
