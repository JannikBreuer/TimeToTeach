using TimeToTeach.WebApi.Models.Dtos.GradeWeight;

namespace TimeToTeach.WebApi.Models.Dtos.Class;

public class ClassDto
{
    public string Name { get; set; } = null!;

    public DateTime CreatedAt { get; set; }

    public Guid Id { get; set; }

    public IList<GradeWeightDto> GradeWeights { get; set; } = null!;
}
