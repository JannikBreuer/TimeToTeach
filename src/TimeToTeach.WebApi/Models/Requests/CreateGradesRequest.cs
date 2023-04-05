using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Requests;

public class CreateGradesRequest
{
    [Required]
    public IList<CreateGradeRequest> NewGrades { get; set; }

    [Required]
    public Guid RelatedClassId { get; set; }

    [Required]
    public Guid RelatedSubjectId { get; set; }

    [Required]
    public GradeType GradeType { get; set; }
}
