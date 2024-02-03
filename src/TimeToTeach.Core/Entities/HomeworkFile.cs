namespace TimeToTeach.Core.Entities;

public class HomeworkFile : BaseEntity
{
    public string FileUrl { get; set; } = null!;

    public string FileName { get; set; } = null!;
    
    public int HomeworkId { get; set; }

    public Homework Homework { get; set; } = null!;
}
