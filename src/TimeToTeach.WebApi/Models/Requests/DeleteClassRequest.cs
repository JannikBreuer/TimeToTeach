using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests;

public class DeleteClassRequest
{
    [Required]
    public string Name { get; set; }
}
