namespace TimeToTeach.Core.Entities;

public class Subject : BaseEntity
{
    public string Name { get; set; } = null!;

    public Guid TeacherId { get; set; }

    public Teacher Teacher { get; set; } = null!;

    public List<Class> Classes { get; set; } = null!;
}
