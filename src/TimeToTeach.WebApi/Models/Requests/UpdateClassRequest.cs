using System.ComponentModel.DataAnnotations;
using TimeToTeach.WebApi.Models.Dtos.GradeWeighting;

namespace TimeToTeach.WebApi.Models.Requests;

public class UpdateClassRequest
{
    [Required]
    public string NewName { get; set; }

    public IList<Guid> StudentIds { get; set; }
    
    [Required]
    public IList<GradeWeightingDto> GradeWeightings { get; set; }
}
