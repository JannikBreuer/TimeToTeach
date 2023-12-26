using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests.Subject;

public record RenameSubjectRequest([Required] string NewName);
