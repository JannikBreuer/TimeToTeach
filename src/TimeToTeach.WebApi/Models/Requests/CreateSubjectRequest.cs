using System.ComponentModel.DataAnnotations;

namespace TimeToTeach.WebApi.Models.Requests;

public record CreateSubjectRequest([Required] string Name);
