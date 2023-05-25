using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Dtos.GradeWeight;

public class GradeWeightDto
{
    [Required]
    public GradeWeightType Type { get; set; }
    
    [Required]
    public int Percent { get; set; }
}
