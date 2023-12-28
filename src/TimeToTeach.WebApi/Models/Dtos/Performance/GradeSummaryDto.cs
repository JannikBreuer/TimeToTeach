using System.Text.Json.Serialization;
using TimeToTeach.WebApi.Json;

namespace TimeToTeach.WebApi.Models.Dtos.Performance;

public class GradeSummaryDto
{
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int StudentId { get; set; }
    
    public int? AverageOralGradePoints { get; set; }
    
    public int? AverageWrittenGradePoints { get; set; } 
    
    public int? AverageDeliveryGradePoints { get; set; }
    
    public int? EndGradePoints { get; set; }
}