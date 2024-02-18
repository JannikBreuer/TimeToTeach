using System.Text.Json.Serialization;
using TimeToTeach.WebApi.Json;

namespace TimeToTeach.WebApi.Models.Dtos.Homework;

public class HomeworkFileDto
{
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int Id { get; set; }

    public string FileUrl { get; set; } = null!;

    public string FileName { get; set; } = null!;
}
