using System.ComponentModel.DataAnnotations;
using TimeToTeach.WebApi.Models.Dtos.GradeWeighting;

namespace TimeToTeach.WebApi.Models.Requests;

public class CreateClassRequest
{
    [Required]
    public string Name { get; set; }

    [Required]
    public string SubjectName { get; set; }

    [Required]
    public IList<GradeWeightingDto> GradeWeightings { get; set; }
    
    public IList<Guid> StudentIds { get; set; }
}
