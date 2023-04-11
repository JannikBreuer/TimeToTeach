namespace TimeToTeach.Core.Models;

public class CreateGrade
{
    public string GradeFieldId { get; set; }
    
    public float GradeNumber { get; set; }

    public Guid RelatedStudentId { get; set; }
}
