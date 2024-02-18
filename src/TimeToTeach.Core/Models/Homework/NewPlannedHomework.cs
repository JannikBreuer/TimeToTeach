using TimeToTeach.Core.Interfaces.Storage;

namespace TimeToTeach.Core.Models.Homework;

public class NewPlannedHomework
{
    public NewPlannedHomework()
    {
    }

    public NewPlannedHomework(string title, DateOnly plannedDate, int plannedHour, List<IFile> newFiles)
    {
        this.Title = title;
        this.PlannedDate = plannedDate;
        this.PlannedHour = plannedHour;
        this.NewFiles = newFiles;
    }

    public string Title { get; set; } = null!;
    
    public DateOnly PlannedDate { get; set; } 
    
    public int PlannedHour { get; set; }

    public List<IFile> NewFiles { get; set; } = new();
}