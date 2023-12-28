using System.Text.Json.Serialization;
using TimeToTeach.WebApi.Json;

namespace TimeToTeach.WebApi.Models.Dtos.Homework;

public class DueHomeworkDto
{
    public string Title { get; set; } = null!;
    
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int HomeworkId { get; set; }

    public List<StudentHomeworkDto> StudentHomeworks { get; set; } = new();
}