using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using TimeToTeach.WebApi.Json;

namespace TimeToTeach.WebApi.Models.Requests.Subject;

public class CreateMultipleCoursesForOneSubjectRequest(int subjectId, List<int> classIds)
{
    [Required]
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int SubjectId { get; } = subjectId;
    
    [Required]
    [JsonConverter(typeof(ShortIdListJsonConverter))]
    public List<int> ClassIds { get; } = classIds;
}