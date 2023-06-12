using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests;

public record CreateOrUpdateStudentRequest([Required] string FirstName, [Required] string LastName, [Required] List<string> RelatedClassNames);
