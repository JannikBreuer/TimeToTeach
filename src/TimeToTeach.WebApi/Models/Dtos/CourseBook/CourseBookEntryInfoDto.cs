using System.Text.Json.Serialization;
using TimeToTeach.WebApi.Json;

namespace TimeToTeach.WebApi.Models.Dtos.CourseBook;

public class CourseBookEntryInfoDto
{
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int Id { get; set; }

    public string Title { get; set; } = null!;
    
    public string? Notes { get; set; } 
    
    public int Hour { get; set; }
    
    public DateOnly Date { get; set; }
}