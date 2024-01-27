using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Requests.Grade;

public record GetPerformancesRequest([Required] GradeType Type, [Required] DateOnly From, [Required] DateOnly To);
