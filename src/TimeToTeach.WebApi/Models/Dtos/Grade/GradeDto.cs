using System.Text.Json.Serialization;
using TimeToTeach.WebApi.Json;

namespace TimeToTeach.WebApi.Models.Dtos.Grade;

public class GradeDto
{
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int Id { get; set; }
    
    public int GradePoints { get; set; }

    public string Comment { get; set; } = null!;
    
    public DateTime CreatedAt { get; set; }
    
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int RelatedStudentId { get; set; }
    
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int RelatedPerformanceId { get; set; }
}