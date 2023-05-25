using TimeToTeach.WebApi.Models.Dtos.GradeWeight;

namespace TimeToTeach.WebApi.Models.Responses;

public class CreateClassResponse
{
    public string Name { get; set; }

    public string RelatedSubjectName { get; set; }

    public DateTime CreatedAt { get; set; }

    public Guid Id { get; set; }
    
    public IList<GradeWeightDto> GradeWeights { get; set; }
    
    public IList<Guid> StudentIds { get; set; }
}
