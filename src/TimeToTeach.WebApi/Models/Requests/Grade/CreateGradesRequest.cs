using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Json;

namespace TimeToTeach.WebApi.Models.Requests.Grade;

public class CreateGradesRequest(
    IList<CreateGrade> newGrades,
    int relatedClassId,
    int relatedSubjectId,
    GradeType gradeType)
{
    [Required]
    public IList<CreateGrade> NewGrades { get; } = newGrades;
    
    [JsonConverter(typeof(ShortIdJsonConverter))]
    [Required]
    public int RelatedClassId { get; } = relatedClassId;
    
    [JsonConverter(typeof(ShortIdJsonConverter))]
    [Required]
    public int RelatedSubjectId { get; } = relatedSubjectId;
    
    [Required]
    public GradeType GradeType { get; } = gradeType;
}
