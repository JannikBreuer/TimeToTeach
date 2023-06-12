using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Entities;

public class CourseGradeEntry : BaseEntity
{
    public string DisplayName { get; set; } = null!;
    
    public GradeType Type { get; set; }
    
    public Subject Subject { get; set; } = null!;
    
    public Guid SubjectId { get; set; }
    
    public Class Class { get; set; } = null!;
    
    public Guid ClassId { get; set; }

    public IList<Grade> Grades { get; set; } = null!;
    
    public Guid TeacherId { get; set; }
}

