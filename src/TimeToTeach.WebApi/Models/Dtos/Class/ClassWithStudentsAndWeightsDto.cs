using TimeToTeach.WebApi.Models.Dtos.Student;

namespace TimeToTeach.WebApi.Models.Dtos.Class;

public class ClassWithStudentsAndWeightsDto: ClassDto
{
    public List<StudentWithClassNamesDto> StudentIds { get; set; } = null!;
}
