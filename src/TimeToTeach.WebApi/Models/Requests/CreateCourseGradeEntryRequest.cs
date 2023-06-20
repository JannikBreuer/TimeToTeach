using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Requests;

public record CreateCourseGradeEntryRequest([Required] string DisplayName, [Required] GradeType Type, [Required] DateOnly CreatedAt);