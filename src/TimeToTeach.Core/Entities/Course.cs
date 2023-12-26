namespace TimeToTeach.Core.Entities;

public class Course : BaseEntity
{
    public Teacher Teacher { get; set; } = null!;
    
    public int TeacherId { get; set; }
    
    public int SubjectId { get; set; }

    public Subject Subject { get; set; } = null!;
    
    public int ClassId { get; set; }

    public Class Class { get; set; } = null!;

    public List<CourseSchedule>? CourseSchedules { get; set; }
}
