namespace TimeToTeach.Core.Entities;

public class Homework : BaseEntity
{
    public Guid SchoolHourId { get; set; }

    public ClassBookEntry ClassBookEntry { get; set; } = null!;
    
    public string Title { get; set; } = null!;
    
    public List<StudentHomework> StudentHomeworks { get; set; } = null!;
}
