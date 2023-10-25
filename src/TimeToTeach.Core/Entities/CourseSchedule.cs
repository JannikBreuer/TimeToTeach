namespace TimeToTeach.Core.Entities;

public class CourseSchedule : BaseEntity
{
    public DateOnly StartDate { get; set; }

    public List<CourseScheduleEntry> ScheduleEntries { get; set; } = null!;
    
    public Guid CourseId { get; set; }

    public Course Course { get; set; } = null!;
}
