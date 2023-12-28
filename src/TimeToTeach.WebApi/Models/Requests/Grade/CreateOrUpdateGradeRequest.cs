using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using TimeToTeach.WebApi.Json;

namespace TimeToTeach.WebApi.Models.Requests.Grade;

public class CreateOrUpdateGradeRequest(
    int gradePoints,
    int relatedPerformanceId,
    int relatedStudentId,
    string? comment)
{
    [Required] 
    public int GradePoints { get; } = gradePoints;

    [Required] 
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int RelatedPerformanceId { get; } = relatedPerformanceId;
    
    [Required] 
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int RelatedStudentId { get; } = relatedStudentId;
    
    public string? Comment { get; } = comment;
}
