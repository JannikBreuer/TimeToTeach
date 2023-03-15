using TimeToTeach.WebApi.Models.Dtos.Student;

namespace TimeToTeach.WebApi.Models.Dtos.Class;

public class ClassWithStudentsDto: ClassDto
{
    public List<StudentDto> StudentIds { get; set; }
}
