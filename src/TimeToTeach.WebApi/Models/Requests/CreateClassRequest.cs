using System.ComponentModel.DataAnnotations;
using TimeToTeach.WebApi.Models.Dtos.GradeWeighting;

namespace TimeToTeach.WebApi.Models.Requests;

public class CreateClassRequest
{
    [Required]
    public string Name { get; set; }

    [Required]
    public IList<string> RelatedSubjectNames { get; set; }

    [Required]
    public IList<GradeWeightingDto> GradeWeights { get; set; }
    
    public IList<Guid> StudentIds { get; set; }
}
