using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.Core.Models;

public class CreateStudent
{
    [Required]
    public string FirstName { get; set; }

    [Required]
    public string LastName { get; set; }

    [Required]
    public Guid TeacherId { get; set; }
    // List of Subjects

    public IList<string> ClassNames { get; set; }
}
