using TimeToTeach.Core.Interfaces.Storage;

namespace TimeToTeach.Core.Models.Homework;

public class UpdatedPlannedHomework
{
    public int HomeworkId { get; set; }

    public string Title { get; set; } = null!;
    
    public DateOnly PlannedDate { get; set; }

    public int PlannedHour { get; set; }

    public List<HomeworkFile> Files { get; set; } = new();

    public List<IFile>? NewFiles { get; set; }
}
