using System.ComponentModel.DataAnnotations;
using TimeToTeach.WebApi.Models.Dtos.Homework;
using TimeToTeach.WebApi.Models.Dtos.Student;

namespace TimeToTeach.WebApi.Models.Requests.CourseBook;

public record UpdateCourseBookEntryRequest([Required] string Title, string? Notes, List<PlannedHomeworkDto> PlannedHomeworks, List<NewPlannedHomeworkDto> NewPlannedHomeworks, List<DueHomeworkDto> DueHomeworks, List<StudentAttendanceDto> StudentAttendances);