namespace TimeToTeach.Core.Entities;

public class CourseScheduleEntry : BaseEntity
{
    public DayOfWeek DayOfWeek { get; set; }
    
    public int Hour { get; set; }
    
    // Is used to define different schedules for different "weeks/Cycles"
    public int? Cycle { get; set; }
    
    public Guid CourseScheduleId { get; set; }

    public CourseSchedule CourseSchedule { get; set; } = null!;
}
