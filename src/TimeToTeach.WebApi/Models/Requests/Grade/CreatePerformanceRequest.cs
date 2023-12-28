using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Requests.Grade;

public record CreatePerformanceRequest([Required] string DisplayName, [Required] GradeType Type, [Required] DateOnly CreatedAt);