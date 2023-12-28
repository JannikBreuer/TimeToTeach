using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests.Grade;

public record GetGradeSummaryRequest([Required] DateOnly From, [Required] DateOnly To);
