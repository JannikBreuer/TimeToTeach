namespace TimeToTeach.WebApi.Models.Dtos.Student;

public class StudentDto
{
    public int Id { get; set; }

    public string FirstName { get; set; } = null!;

    public string LastName { get; set; } = null!;

    public DateTime CreatedAt { get; set; }

}
