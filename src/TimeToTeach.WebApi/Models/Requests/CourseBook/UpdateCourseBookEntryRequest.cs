using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models.CourseBook;

namespace TimeToTeach.WebApi.Models.Requests.CourseBook;

public record UpdateCourseBookEntryRequest([Required] string Title, string? Notes, List<PlannedHomeworks> PlannedHomeworks, List<DueHomework> DueHomeworks, List<StudentAttendance> StudentAttendances);