namespace TimeToTeach.WebApi.Models;

public class StudentDto
{
    public Guid Id { get; set; }

    public string FirstName { get; set; }

    public string LastName { get; set; }

    public DateTime CreatedAt { get; set; }

    public IList<string> Classes { get; set; }
}
