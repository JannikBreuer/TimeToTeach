using System.Text.Json.Serialization;
using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Json;
using TimeToTeach.WebApi.Models.Dtos.Grade;

namespace TimeToTeach.WebApi.Models.Dtos.Performance;

public class PerformanceDto
{
    public string DisplayName { get; set; } = null!;
    
    public DateOnly CreatedAtFilterDate { get; set; }
    
    public DateTime CreatedAt { get; set; }
    
    public GradeType Type { get; set; }
    
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int Id { get; set; }

    public IList<GradeDto> Grades { get; set; } = new List<GradeDto>();
}