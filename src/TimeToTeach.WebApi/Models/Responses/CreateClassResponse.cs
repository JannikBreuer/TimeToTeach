using TimeToTeach.WebApi.Models.Dtos.GradeWeighting;

namespace TimeToTeach.WebApi.Models.Responses;

public class CreateClassResponse
{
    public string Name { get; set; }

    public string RelatedSubjectName { get; set; }

    public DateTime CreatedAt { get; set; }

    public Guid Id { get; set; }
    
    public IList<GradeWeightingDto> GradeWeightings { get; set; }
    
    public IList<Guid> StudentIds { get; set; }
}
