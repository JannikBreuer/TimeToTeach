using System.Text.Json.Serialization;
using TimeToTeach.WebApi.Json;

namespace TimeToTeach.WebApi.Models.Requests.Course;

public class CreateCourseRequest(int classId, int subjectId)
{
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int ClassId { get; } = classId;
    
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int SubjectId { get; } = subjectId;
}
