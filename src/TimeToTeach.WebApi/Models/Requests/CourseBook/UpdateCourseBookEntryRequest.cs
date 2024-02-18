using System.ComponentModel.DataAnnotations;
using TimeToTeach.WebApi.Models.Dtos.Homework;
using TimeToTeach.WebApi.Models.Dtos.Student;

namespace TimeToTeach.WebApi.Models.Requests.CourseBook;

public class UpdateCourseBookEntryRequest
{
    [Required] public string Title { get; set; } = null!;

    public string? Notes { get; set; }

    public List<UpdatedPlannedHomeworkDto> PlannedHomeworks { get; set; } = [];

    public List<NewPlannedHomeworkDto> NewPlannedHomeworks { get; set; } = [];

    public List<StudentAttendanceDto> StudentAttendances { get; set; } = [];

    public List<DueHomeworkDto> DueHomeworks = [];
}
