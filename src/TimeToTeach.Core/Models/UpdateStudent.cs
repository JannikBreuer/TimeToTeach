using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.Core.Models;

public class UpdateStudent
{
    [Required]
    public string FirstName { get; set; }

    [Required]
    public string LastName { get; set; }

    public IList<string> Classes { get; set; } = new List<string>();

    public Guid StudentId { get; set; }

    public Guid TeacherId { get; set; }
}
