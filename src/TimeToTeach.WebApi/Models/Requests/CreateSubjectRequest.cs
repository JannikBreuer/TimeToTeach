using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests;

public class CreateSubjectRequest
{
    [Required]
    public string Name { get; set; }
}
