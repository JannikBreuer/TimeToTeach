namespace TimeToTeach.Core.Models.Grade;

public class GradeModel
{
    public int Id { get; set; }

    public int GradePoints { get; set; }

    public DateTime CreatedAt { get; set; }

    public int RelatedStudentId { get; set; }
    
    public int RelatedCourseGradeEntryId { get; set; }
    
    public string? Comment { get; set; }
}
