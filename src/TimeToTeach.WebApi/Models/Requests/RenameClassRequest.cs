using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests;

public class RenameClassRequest
{
    [Required]
    public string NewName { get; set; }
}
