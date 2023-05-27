namespace TimeToTeach.Core.Models;

public class CreateOrUpdateGrade
{
    public Guid GradeId { get; set; }

    public string Comment { get; set; }

    public int GradePoints { get; set; }
    
    public Guid RelatedCourseGradeEntryId { get; set; }

    public Guid RelatedStudentId { get; set; }

    public GradeType GradeType { get; set; }

    public Guid TeacherId { get; set; }
}
