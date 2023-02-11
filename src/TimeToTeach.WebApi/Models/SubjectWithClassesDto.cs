namespace TimeToTeach.WebApi.Models;

public class SubjectWithClassesDto : SubjectDto
{
    public IList<ClassDto> Classes { get; set; }
}
