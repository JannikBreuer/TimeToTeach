namespace TimeToTeach.Core.Models.CourseBook;

/// <summary>
/// Homework which should be done in the current class book entry
/// </summary>
public class DueHomework(Guid homeworkId, List<StudentHomeworkModel> studentHomeworks)
{
    public Guid HomeworkId { get; set; } = homeworkId;

    public List<StudentHomeworkModel> StudentHomeworks { get; set; } = studentHomeworks;
};