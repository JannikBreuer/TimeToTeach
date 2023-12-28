using System.Text.Json.Serialization;
using TimeToTeach.WebApi.Json;

namespace TimeToTeach.WebApi.Models.Dtos.Student;

public class StudentAttendanceDto
{
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int StudentId { get; set; }

    public bool IsPresent { get; set; }
}