namespace TimeToTeach.Core.Models;

public class CreateGrade
{
    public float? GradeNumber { get; set; }

    public Guid RelatedStudentId { get; set; }
}
