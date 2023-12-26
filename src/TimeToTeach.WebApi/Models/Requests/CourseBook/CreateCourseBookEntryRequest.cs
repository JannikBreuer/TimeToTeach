using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models.CourseBook;

namespace TimeToTeach.WebApi.Models.Requests.CourseBook;

public record CreateCourseBookEntryRequest([Required] DateOnly Date, [Required] int Hour, string? Notes, [Required] string Title, List<PlannedHomeworks> PlannedHomeworks, List<DueHomework> DueHomeworks, List<StudentAttendance> StudentAttendances);