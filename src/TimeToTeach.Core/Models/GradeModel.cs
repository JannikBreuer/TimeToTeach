namespace TimeToTeach.Core.Models;

public class GradeModel
{
    public int GradeFieldId { get; set; }

    public float GradeNumber { get; set; }

    public Guid RelatedStudentId { get; set; }
}
