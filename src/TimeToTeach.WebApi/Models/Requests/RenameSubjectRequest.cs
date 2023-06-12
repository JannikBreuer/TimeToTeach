using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests;

public record RenameSubjectRequest([Required] string NewName);
