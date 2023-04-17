using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Requests;

public class CreateGrade
{
    [Required]
    public float GradeNumber { get; set; }

    [Required]
    public Guid RelatedStudentId { get; set; }

    [Required]
    public int GradeFieldId { get; set; }
}
