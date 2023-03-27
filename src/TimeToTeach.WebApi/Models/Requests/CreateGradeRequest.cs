using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Requests;

public class CreateGradeRequest
{
    public float? GradeNumber { get; set; }

    [Required]
    public GradeType GradeType { get; set; }

    [Required]
    public Guid RelatedStudentId { get; set; }

    [Required]
    public Guid RelatedClassId { get; set; }

    [Required]
    public Guid RelatedSubjectId { get; set; }
}
