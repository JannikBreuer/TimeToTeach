using System.Text.Json.Serialization;
using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Json;

namespace TimeToTeach.WebApi.Models.Dtos.Course;

public class CourseScheduleDto
{
    public bool IsActive { get; set;  }
    
    public bool IsMultiWeek { get; set; }

    public DateOnly StartDate { get; set; }

    public List<ScheduleDay> ScheduleEntries { get; set; } = new();
    
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int Id { get; set; }
}
