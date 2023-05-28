using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Requests;

public class CreateCourseGradeEntryRequest
{
    [Required]
    public string DisplayName { get; set; }
    
    [Required]
    public GradeType Type { get; set; }
}