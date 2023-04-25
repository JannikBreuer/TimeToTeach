namespace TimeToTeach.Core.Models;

public class GradeModel
{
    public Guid Id { get; set; }

    public string GradeWithSign { get; set; }

    public DateTime CreatedAt { get; set; }

    public Guid RelatedStudentId { get; set; }

    public GradeType Type { get; set; }

    public int GradeFieldId { get; set; }
}
