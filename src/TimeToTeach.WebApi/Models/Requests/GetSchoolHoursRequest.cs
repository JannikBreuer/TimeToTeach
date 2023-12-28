using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests;

public record GetSchoolHoursRequest([Required] DateOnly From, [Required] DateOnly To);
