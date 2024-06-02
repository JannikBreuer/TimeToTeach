namespace TimeToTeach.Core.Models.Homework;

/// <summary>
/// Homework which should be done in the current class book entry
/// </summary>
public class DueHomework
{
    public string Title { get; set; } = null!;
    
    public int HomeworkId { get; set; }

    public List<StudentHomeworkModel> StudentHomeworks { get; set; } = [];

    public List<HomeworkFile> HomeworkFiles { get; set; } = [];
};