using TimeToTeach.Core.Interfaces.Storage;

namespace TimeToTeach.Core.Models.Homework;

public class UpdatedPlannedHomework
{
    public UpdatedPlannedHomework()
    {
        
    }

    public UpdatedPlannedHomework(int homeworkId, string title, DateOnly plannedDate, int plannedHour, List<HomeworkFile> files, List<IFile>? newFiles)
    {
        this.HomeworkId = homeworkId;
        this.Title = title;
        this.PlannedDate = plannedDate;
        this.PlannedHour = plannedHour;
        this.Files = files;
        this.NewFiles = newFiles;
    }
    
    public int HomeworkId { get; set; }

    public string Title { get; set; } = null!;
    
    public DateOnly PlannedDate { get; set; }

    public int PlannedHour { get; set; }

    public List<HomeworkFile> Files { get; set; } = new();

    public List<IFile>? NewFiles { get; set; }
}
