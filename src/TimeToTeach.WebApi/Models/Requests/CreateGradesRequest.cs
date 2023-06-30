using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Requests;

public record CreateGradesRequest([Required] IList<CreateGrade> NewGrades, [Required] Guid RelatedClassId, [Required] Guid RelatedSubjectId, [Required] GradeType GradeType);
