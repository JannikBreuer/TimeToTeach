using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Requests;

public record GetAverageGradeRequest([Required] GradeType GradeType, [Required] DateOnly From, [Required] DateOnly To);
