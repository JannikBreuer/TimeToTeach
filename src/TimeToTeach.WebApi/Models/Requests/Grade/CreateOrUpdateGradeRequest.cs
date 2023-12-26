using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests.Grade;

public record CreateOrUpdateGradeRequest([Required] int GradePoints, [Required] int RelatedCourseGradeEntryId, [Required] int RelatedStudentId, string? Comment);
