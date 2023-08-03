namespace TimeToTeach.WebApi.Models.Dtos.Class;

public class ClassGeneralInfoDto
{
    public string Name { get; set; } = null!;

    public DateTime CreatedAt { get; set; }

    public Guid Id { get; set; }
}