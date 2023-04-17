namespace TimeToTeach.Core.Models;

public class CreateGrade
{
    public int GradeFieldId { get; set; }

    public float GradeNumber { get; set; }

    public Guid RelatedStudentId { get; set; }

    public Guid RelatedSubjectId { get; set; }

    public Guid RelatedClassId { get; set; }

    public GradeType GradeType { get; set; }

    public Guid TeacherId { get; set; }
}
