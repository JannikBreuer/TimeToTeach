using System.Text.Json.Serialization;
using TimeToTeach.WebApi.Json;

namespace TimeToTeach.WebApi.Models.Dtos.Class;

public class ClassGeneralInfoDto
{
    public string Name { get; set; } = null!;

    public DateTime CreatedAt { get; set; }

    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int Id { get; set; }
}