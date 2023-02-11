using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests;

public class CreateClassRequest
{
    [Required]
    public string Name { get; set; }

    [Required]
    public string SubjectName { get; set; }
}
