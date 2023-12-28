using System.Text.Json.Serialization;
using TimeToTeach.WebApi.Json;

namespace TimeToTeach.WebApi.Models.Dtos.Student;

public class StudentDto
{
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int Id { get; set; }

    public string FirstName { get; set; } = null!;

    public string LastName { get; set; } = null!;

    public DateTime CreatedAt { get; set; }

}
