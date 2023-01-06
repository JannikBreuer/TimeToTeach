namespace TimeToTeach.Core.Entities;

public class Class
{
    public string Name { get; set; }

    public List<Student> Students { get; set; }

    public Guid UserId { get; set; }
}
