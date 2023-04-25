using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests;

public class UpdateGradeRequest
{
    [Required]
    public string NewGradeWithSign { get; set; }
}
