using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests.Grade;

public class CreateGrade
{
    [Required]
    public float GradeNumber { get; set; }

    [Required]
    public Guid RelatedStudentId { get; set; }

    [Required]
    public int GradeFieldId { get; set; }
}
