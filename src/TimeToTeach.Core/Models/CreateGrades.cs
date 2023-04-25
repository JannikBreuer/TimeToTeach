namespace TimeToTeach.Core.Models;

public class CreateGrades
{
    public IList<CreateGradeModel> NewGrades { get; set; }

    public Guid RelatedSubjectId { get; set; }

    public Guid RelatedClassId { get; set; }

    public GradeType GradeType { get; set; }

    public Guid TeacherId { get; set; }
}
