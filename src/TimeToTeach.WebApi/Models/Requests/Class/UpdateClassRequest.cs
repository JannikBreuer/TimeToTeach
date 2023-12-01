using System.ComponentModel.DataAnnotations;
using TimeToTeach.WebApi.Models.Dtos.GradeWeight;

namespace TimeToTeach.WebApi.Models.Requests.Class;

public record UpdateClassRequest
{
    [Required] public string NewName { get; set; } = null!;

    public IList<Guid> StudentIds { get; set; } = new List<Guid>();

    [Required] public IList<GradeWeightDto> GradeWeights { get; set; } = null!;
}
