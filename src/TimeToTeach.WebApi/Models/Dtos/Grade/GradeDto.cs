using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Dtos.Grade;

public class GradeDto
{
    public Guid Id { get; set; }

    public int GradePoints { get; set; }

    public string Comment { get; set; }

    public DateTime CreatedAt { get; set; }

    public Guid RelatedStudentId { get; set; }

    public GradeType Type { get; set; }

    public int GradeFieldId { get; set; }

    // We do net include the ClassName here since the frontend already knows the class and subject where this
    // grade belongs to. It would just be a join to two other tables which is not necessary.
    // public string RelatedClassName { get; set; }
}
