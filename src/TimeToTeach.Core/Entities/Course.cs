namespace TimeToTeach.Core.Entities;

public class Course : BaseEntity
{
    public Teacher Teacher { get; set; } = null!;
    
    public Guid TeacherId { get; set; }
    
    public Guid SubjectId { get; set; }

    public Subject Subject { get; set; } = null!;
    
    public Guid ClassId { get; set; }

    public Class Class { get; set; } = null!;

    public List<CourseSchedule>? CourseSchedules { get; set; }
}
