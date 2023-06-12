using TimeToTeach.WebApi.Models.Dtos.Student;

namespace TimeToTeach.WebApi.Models.Dtos.Class;

public class ClassWithStudentsDto: ClassDto
{
    public List<StudentWithClassNamesDto> StudentIds { get; set; } = null!;
}
