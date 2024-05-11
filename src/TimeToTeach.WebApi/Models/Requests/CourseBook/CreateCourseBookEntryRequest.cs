using System.ComponentModel.DataAnnotations;
using TimeToTeach.WebApi.Models.Dtos.Homework;
using TimeToTeach.WebApi.Models.Dtos.Student;

namespace TimeToTeach.WebApi.Models.Requests.CourseBook;

public class CreateCourseBookEntryRequest
{
    [Required]
    public DateOnly Date { get; set; }
    
    [Required]
    public int Hour { get; set; }
    
    public string? Notes { get; set; }

    [Required] 
    public string Title { get; set; } = null!;

    public List<NewPlannedHomeworkDto> NewPlannedHomeworks { get; set; } = [];

    public List<DueHomeworkDto> DueHomeworks { get; set; } = [];

    public List<StudentAttendanceDto> StudentAttendances{ get; set; } = [];
}