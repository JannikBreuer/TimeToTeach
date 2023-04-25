namespace TimeToTeach.Core.Models;

public class CreateGradeModel
{
    public int GradeFieldId { get; set; }

    public string GradeWithSign { get; set; }

    public Guid RelatedStudentId { get; set; }
}
