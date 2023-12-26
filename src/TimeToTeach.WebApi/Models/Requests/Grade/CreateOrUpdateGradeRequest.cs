using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests.Grade;

public record CreateOrUpdateGradeRequest([Required] int GradePoints, [Required] Guid RelatedCourseGradeEntryId, [Required] Guid RelatedStudentId, string? Comment);
