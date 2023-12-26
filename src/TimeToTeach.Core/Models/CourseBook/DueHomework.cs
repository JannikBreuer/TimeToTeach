namespace TimeToTeach.Core.Models.CourseBook;

/// <summary>
/// Homework which should be done in the current class book entry
/// </summary>
public class DueHomework(string title, int homeworkId, List<StudentHomeworkModel> studentHomeworks)
{
    public string Title { get; set; } = title;
    
    public int HomeworkId { get; set; } = homeworkId;

    public List<StudentHomeworkModel> StudentHomeworks { get; set; } = studentHomeworks;
};