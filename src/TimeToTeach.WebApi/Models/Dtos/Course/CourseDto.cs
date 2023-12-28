using System.Text.Json.Serialization;
using TimeToTeach.WebApi.Json;
using TimeToTeach.WebApi.Models.Dtos.Class;
using TimeToTeach.WebApi.Models.Dtos.Subject;

namespace TimeToTeach.WebApi.Models.Dtos.Course;

public class CourseDto
{
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int Id { get; set; }
    
    public DateTime CreatedAt { get; set; }

    public ClassGeneralInfoDto Class { get; set; } = null!;

    public SubjectDto Subject { get; set; } = null!;
}