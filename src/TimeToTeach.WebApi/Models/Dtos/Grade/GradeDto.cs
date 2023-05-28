namespace TimeToTeach.WebApi.Models.Dtos.Grade;

public class GradeDto
{
    public Guid Id { get; set; }

    public int GradePoints { get; set; }

    public string Comment { get; set; }

    public DateTime CreatedAt { get; set; }

    public Guid RelatedStudentId { get; set; }
    
    public Guid RelatedCourseGradeEntryId { get; set; }
}
