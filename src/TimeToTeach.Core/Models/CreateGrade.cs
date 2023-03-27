namespace TimeToTeach.Core.Models;

public class CreateGrade
{
    public float? GradeNumber { get; set; }

    public GradeType GradeType { get; set; }

    public Guid RelatedStudentId { get; set; }

    public Guid RelatedClassId { get; set; }

    public Guid RelatedSubjectId { get; set; }
}
