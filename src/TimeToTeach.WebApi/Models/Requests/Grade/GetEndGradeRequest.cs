using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests.Grade;

public record GetEndGradeRequest([Required] DateOnly From, [Required] DateOnly To);
