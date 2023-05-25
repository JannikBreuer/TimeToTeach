using System.ComponentModel.DataAnnotations;
using TimeToTeach.WebApi.Models.Dtos.GradeWeight;

namespace TimeToTeach.WebApi.Models.Requests;

public class CreateClassRequest
{
    [Required]
    public string Name { get; set; }

    public IList<string> SubjectNames { get; set; }

    [Required]
    public IList<GradeWeightDto> GradeWeights { get; set; }
    
    public IList<Guid> StudentIds { get; set; }
}
