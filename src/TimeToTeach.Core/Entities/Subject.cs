namespace TimeToTeach.Core.Entities;

public class Subject : BaseEntity
{
    public string Name { get; set; } = null!;

    public int TeacherId { get; set; }

    public Teacher Teacher { get; set; } = null!;
}
