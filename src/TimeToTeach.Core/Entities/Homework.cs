namespace TimeToTeach.Core.Entities;

public class Homework : BaseEntity
{
    public Guid ClassBookEntryId { get; set; }

    /// <summary>
    /// The ClassBookEntry where the homework was created
    /// </summary>
    public ClassBookEntry ClassBookEntry { get; set; } = null!;

    public string Title { get; set; } = null!;

    public List<StudentHomework> StudentHomeworks { get; set; } = null!;

    
    // Via 'PlannedHour' and 'PlannedData' we find out for which ClassBookEntry this homework was planned ofr
    public int PlannedHour { get; set; }
    
    public DateOnly PlannedDate { get; set; }
}
