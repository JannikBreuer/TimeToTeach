using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Dtos.GradeWeighting;

public class GradeWeightingDto
{
    [Required]
    public GradeWeightingType Type { get; set; }
    
    [Required]
    public int Percent { get; set; }
}
