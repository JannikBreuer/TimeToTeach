namespace TimeToTeach.Core.Entities;

public class Grade : BaseEntity
{
    public int GradePoints { get; set; }

    public string? Comment { get; set; }
    
    public Student Student { get; set; } = null!;

    public Guid StudentId { get; set; }

    public CourseGradeEntry CourseGradeEntry { get; set; } = null!;
    
    public Guid CourseGradeEntryId { get; set; }
}
