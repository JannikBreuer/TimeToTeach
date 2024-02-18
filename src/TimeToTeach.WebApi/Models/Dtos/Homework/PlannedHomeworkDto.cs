using System.Text.Json.Serialization;
using TimeToTeach.WebApi.Json;

namespace TimeToTeach.WebApi.Models.Dtos.Homework;

public class PlannedHomeworkDto
{
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int? HomeworkId { get; set; }

    public string Title { get; set; } = null!;
    
    public DateOnly PlannedDate { get; set; } 
    
    public int PlannedHour { get; set; }

    public List<HomeworkFileDto> Files { get; set; } = new();
}