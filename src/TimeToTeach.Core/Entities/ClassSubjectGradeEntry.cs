namespace TimeToTeach.Core.Entities;

public class ClassSubjectGradeEntry : BaseEntity
{
    
    public Subject Subject { get; set; }
    
    public Guid SubjectId { get; set; }

    public Class Class { get; set; }
    
    public Guid ClassId { get; set; }

    public string Name { get; set; }
}

