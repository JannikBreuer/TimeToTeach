using TimeToTeach.WebApi.Models.Dtos.GradeWeighting;

namespace TimeToTeach.WebApi.Models.Dtos.Class;

public class ClassDto
{
    public string Name { get; set; }

    public DateTime CreatedAt { get; set; }

    public Guid Id { get; set; }
    
    public IList<GradeWeightingDto> GradeWeightings { get; set; }
}
