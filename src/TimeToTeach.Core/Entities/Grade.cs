using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Entities;

public class Grade : BaseEntity
{
    public Student Student { get; set; }

    public Guid StudentId { get; set; }

    public CourseGradeEntry CourseGradeEntry { get; set; }
    
    public Guid CourseGradeEntryId { get; set; }
    
    public int GradePoints { get; set; }

    public string Comment { get; set; }

    public GradeType Type { get; set; }
}
