namespace TimeToTeach.Core.Entities;

public class Student
{
    public string Name { get; set; }

    public List<Class> Classes { get; set; }

    public Guid UserId { get; set; }
}
