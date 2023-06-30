using TimeToTeach.WebApi.Models.Dtos.Class;

namespace TimeToTeach.WebApi.Models.Dtos.Subject;

public class SubjectWithClassesDto : SubjectDto
{
    public IList<ClassDto> Classes { get; set; } = null!;
}
