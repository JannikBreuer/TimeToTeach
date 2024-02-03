namespace TimeToTeach.Core.Entities;

public class Homework : BaseEntity
{
    public int CourseBookEntryId { get; set; }

    /// <summary>
    /// The CourseBookEntry where the homework was created
    /// </summary>
    public CourseBookEntry CourseBookEntry { get; set; } = null!;

    public string Title { get; set; } = null!;

    public List<StudentHomework> StudentHomeworks { get; set; } = null!;

    public List<HomeworkFile> HomeworkFiles { get; set; } = null!;
    
    // Via 'PlannedHour' and 'PlannedData' we find out for which CourseBookEntry this homework was planned ofr
    public int PlannedHour { get; set; }
    
    public DateOnly PlannedDate { get; set; }
}
