using System.Text.Json.Serialization;
using TimeToTeach.Core.Models.Homework;
using TimeToTeach.WebApi.Json;

namespace TimeToTeach.WebApi.Models.Dtos.Homework;

public class StudentHomeworkDto
{
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int StudentId { get; set; }
    
    public HomeworkCompletionStatus CompletionStatus { get; set;  }
}