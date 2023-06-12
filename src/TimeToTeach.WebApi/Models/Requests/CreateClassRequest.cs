using System.ComponentModel.DataAnnotations;
using TimeToTeach.WebApi.Models.Dtos.GradeWeight;

namespace TimeToTeach.WebApi.Models.Requests;

public record CreateClassRequest([Required] string Name, [Required] IList<string> SubjectNames, [Required] IList<GradeWeightDto> GradeWeights, IList<Guid> StudentIds);
