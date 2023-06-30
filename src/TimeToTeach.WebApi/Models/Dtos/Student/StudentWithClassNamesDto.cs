namespace TimeToTeach.WebApi.Models.Dtos.Student;

public class StudentWithClassNamesDto : StudentDto
{
    public IList<string> Classes { get; set; } = null!;
}
