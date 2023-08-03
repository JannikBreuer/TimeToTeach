using TimeToTeach.WebApi.Models.Dtos.GradeWeight;

namespace TimeToTeach.WebApi.Models.Dtos.Class;

public class ClassDto : ClassGeneralInfoDto
{
    public IList<GradeWeightDto> GradeWeights { get; set; } = null!;
}
