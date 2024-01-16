using System.Text.Json.Serialization;
using TimeToTeach.Core.Models.Student;
using TimeToTeach.WebApi.Json;

namespace TimeToTeach.WebApi.Models.Dtos.Student;

public class StudentAttendanceDto
{
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int StudentId { get; set; }

    public StudentAttendanceStatus Status { get; set; }
}