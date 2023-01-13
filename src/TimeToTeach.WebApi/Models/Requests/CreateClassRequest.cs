using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests;

public class CreateClassRequest
{
    [Required]
    public string Name { get; set; }
}
