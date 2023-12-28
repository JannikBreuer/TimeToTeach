using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Requests.Grade;

public class GetPerformancesByTypeRequest
{
    [Required]
    public GradeType Type { get; set; }
}
