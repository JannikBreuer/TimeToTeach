namespace TimeToTeach.Core.Entities;

public class Student : BaseEntity
{
    public string FirstName { get; set; }

    public string LastName { get; set; }

    public List<Class> Classes { get; set; }

    public Guid TeacherId { get; set; }

    public Teacher Teacher { get; set; }

    public List<Grade> Grades { get; set; }
}
