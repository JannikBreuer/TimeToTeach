using System.Text.Json.Serialization;
using TimeToTeach.Core.Models.CourseBook;
using TimeToTeach.WebApi.Json;
using TimeToTeach.WebApi.Models.Dtos.Homework;
using TimeToTeach.WebApi.Models.Dtos.Student;

namespace TimeToTeach.WebApi.Models.Dtos.CourseBook;

public class CourseBookEntryDto
{
    [JsonConverter(typeof(ShortIdJsonConverter))]
    public int Id { get; set; }

    public string Title { get; set; } = null!;
    
    public string? Notes { get; set; }
    
    public int Hour { get; set; } 
    
    public DateOnly Date { get; set; } 
    
    public List<PlannedHomeworkDto> PlannedHomeworks { get; set; } = new();
    
    public List<DueHomeworkDto> DueHomeworks { get; set; } = new();

    public List<StudentAttendanceDto> StudentAttendances { get; set; } = new();
}