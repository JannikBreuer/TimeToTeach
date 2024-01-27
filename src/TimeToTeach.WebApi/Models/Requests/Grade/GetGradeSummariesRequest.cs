using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests.Grade;

public record GetGradeSummariesRequest([Required] DateOnly From, [Required] DateOnly To);
