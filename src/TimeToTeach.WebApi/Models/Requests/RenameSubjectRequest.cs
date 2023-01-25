using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests;

public class RenameSubjectRequest
{
    [Required]
    public string NewName { get; set; }
}
