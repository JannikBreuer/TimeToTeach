namespace TimeToTeach.Core.Entities;

public class HomeworkFile : BaseEntity
{
    public string FileUrl { get; set; } = null!;

    public string FileName { get; set; } = null!;
    
    public int? HomeworkId { get; set; }

    // We marked Homework as nullable since we want to delete the files via job
    public Homework? Homework { get; set; }
    
    public bool Delete { get; set; }
}
