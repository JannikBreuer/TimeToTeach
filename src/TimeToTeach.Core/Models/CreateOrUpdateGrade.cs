namespace TimeToTeach.Core.Models;

public class CreateOrUpdateGrade
{
    public int GradeFieldId { get; set; }

    public string GradeWithSign { get; set; }

    public Guid RelatedStudentId { get; set; }

    public Guid RelatedSubjectId { get; set; }

    public Guid RelatedClassId { get; set; }

    public GradeType GradeType { get; set; }

    public Guid TeacherId { get; set; }
}
