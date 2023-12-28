using System.ComponentModel.DataAnnotations;
using TimeToTeach.WebApi.Models.Dtos.Homework;
using TimeToTeach.WebApi.Models.Dtos.Student;

namespace TimeToTeach.WebApi.Models.Requests.CourseBook;

public record CreateCourseBookEntryRequest([Required] DateOnly Date, [Required] int Hour, string? Notes, [Required] string Title, List<NewPlannedHomeworkDto> NewPlannedHomeworks, List<DueHomeworkDto> DueHomeworks, List<StudentAttendanceDto> StudentAttendances);