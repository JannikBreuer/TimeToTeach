using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests.Grade;

public record UpdatePerformanceRequest([Required] string DisplayName, [Required] DateOnly CreatedAtFilterDate);
