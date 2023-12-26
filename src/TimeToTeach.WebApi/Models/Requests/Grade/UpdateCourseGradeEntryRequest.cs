using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests.Grade;

public record UpdateCourseGradeEntryRequest([Required] string DisplayName, [Required] DateOnly CreatedAtFilterDate);
