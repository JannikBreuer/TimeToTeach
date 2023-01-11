using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models;

public class CreateSubjectDto
{
    [Required]
    public string Name { get; set; }
}
