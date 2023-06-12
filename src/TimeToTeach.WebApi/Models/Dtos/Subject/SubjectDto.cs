namespace TimeToTeach.WebApi.Models.Dtos.Subject;

public class SubjectDto
{
    public string Name { get; set; } = null!;

    public DateTime CreatedAt { get; set; }

    public Guid Id { get; set; }
}
