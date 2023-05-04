using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Requests;

public class CreateGradeRequest
{
    [Required]
    public Guid RelatedClassId { get; set; }

    public string Comment { get; set; }

    [Required]
    public Guid RelatedSubjectId { get; set; }

    [Required]
    public GradeType GradeType { get; set; }

    [Required]
    public int GradePoints { get; set; }

    [Required]
    public Guid RelatedStudentId { get; set; }

    [Required]
    public int GradeFieldId { get; set; }
}
