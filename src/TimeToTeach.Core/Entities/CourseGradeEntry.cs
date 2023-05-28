using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Entities;

public class CourseGradeEntry : BaseEntity
{
    public Subject Subject { get; set; }
    
    public Guid SubjectId { get; set; }
    
    public Guid TeacherId { get; set; }
    
    public Class Class { get; set; }
    
    public Guid ClassId { get; set; }
    
    public IList<Grade> Grades { get; set; }

    public string DisplayName { get; set; }
    
    public GradeType Type { get; set; }
}

