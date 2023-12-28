namespace TimeToTeach.Core.Entities;

public class Grade : BaseEntity
{
    public int GradePoints { get; set; }

    public string? Comment { get; set; }
    
    public Student Student { get; set; } = null!;

    public int StudentId { get; set; }

    public Performance Performance { get; set; } = null!;
    
    public int PerformanceId { get; set; }
}
