using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Requests.Grade;

public record CreateGradesRequest([Required] IList<CreateGrade> NewGrades, [Required] int RelatedClassId, [Required] int RelatedSubjectId, [Required] GradeType GradeType);
