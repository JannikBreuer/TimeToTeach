using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests.Subject;

public record CreateSubjectRequest([Required] string Name);
