namespace TimeToTeach.WebApi.Models;

public class StudentWithClassesDto : StudentDto
{
    public IList<ClassDto> Classes { get; set; }
}
