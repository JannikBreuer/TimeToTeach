namespace TimeToTeach.Core.Entities;

public class Class : BaseEntity
{
    public string Name { get; set; } = null!;

    public IList<Student> Students { get; set; } = null!;

    public IList<Subject>Subjects { get; set; } = null!;
    
    public Guid TeacherId { get; set; }

    public Teacher Teacher { get; set; } = null!;
    
    /// <summary>
    /// A teacher should have the ability to decide how much each grade type counts toward the final grade. Since this often differs between classes ant not subject I decided to keep the weighting part of the class.
    /// </summary>
    public IList<GradeWeight> GradeWeights { get; set; } = null!;
}
