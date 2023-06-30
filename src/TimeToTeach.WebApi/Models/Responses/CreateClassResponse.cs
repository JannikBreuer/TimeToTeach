using TimeToTeach.WebApi.Models.Dtos.GradeWeight;

namespace TimeToTeach.WebApi.Models.Responses;

public record CreateClassResponse(string Name, string RelatedSubjectName, DateTime CreatedAt, Guid Id, IList<GradeWeightDto> GradeWeights, IList<Guid> StudentIds);
