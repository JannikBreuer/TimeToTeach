namespace TimeToTeach.Core.Models;

public class AverageGradeModel
{
    public Guid CourseGradeEntryId { get; set; }
    
    public Guid StudentId { get; set; }
    
    public int AverageGradePoints { get; set; }
}
