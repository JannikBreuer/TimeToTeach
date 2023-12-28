using System.Text.Json.Serialization;
using TimeToTeach.WebApi.Json;

namespace TimeToTeach.WebApi.Models.Dtos.Performance;

public class CalculatedGradeDto
{
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int StudentId { get; set; } 
    
    public int GradePoints { get; set; }
}