using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests.CourseBook;

public record GetCourseBookEntryRequest([Required] int Hour, [Required] DateOnly Date);
