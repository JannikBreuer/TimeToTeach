namespace TimeToTeach.Core.Entities;

public class Subject : BaseEntity
{
    public string Name { get; set; }

    public Guid TeacherId { get; set; }

    public Teacher Teacher { get; set; }

    public IList<Class> Classes { get; set; }

    public IList<Grade> Grades { get; set; }
}
