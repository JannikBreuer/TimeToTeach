namespace TimeToTeach.Core.Entities;

public class Class : BaseEntity
{
    public string Name { get; set; }

    public IList<Student> Students { get; set; }

    public IList<Subject>Subjects { get; set; }

    public IList<Grade> Grades { get; set; }

    public Guid TeacherId { get; set; }

    public Teacher Teacher { get; set; }
    
    /// <summary>
    /// A teacher should have the ability to decide how much each grade type counts toward the final grade. Since this often differs between classes ant not subject I decided to keep the weighting part of the class.
    /// </summary>
    public IList<GradeWeighting> GradeWeightings { get; set; }
}
