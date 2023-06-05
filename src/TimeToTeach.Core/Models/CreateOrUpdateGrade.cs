namespace TimeToTeach.Core.Models;

public class CreateOrUpdateGrade
{
    public string Comment { get; set; }

    public int GradePoints { get; set; }
    
    public Guid RelatedCourseGradeEntryId { get; set; }

    public Guid RelatedStudentId { get; set; }
    
    public Guid TeacherId { get; set; }
}
