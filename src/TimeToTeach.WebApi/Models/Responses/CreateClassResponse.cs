using TimeToTeach.WebApi.Models.Dtos.GradeWeight;

namespace TimeToTeach.WebApi.Models.Responses;

public record CreateClassResponse(string Name, string RelatedSubjectName, DateTime CreatedAt, int Id, IList<GradeWeightDto> GradeWeights, IList<int> StudentIds);
