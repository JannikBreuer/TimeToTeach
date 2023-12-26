using TimeToTeach.Core.Models.Homework;

namespace TimeToTeach.Core.Models.CourseBook;

public class StudentHomeworkModel(int studentId, HomeworkCompletionStatus completionStatus)
{
    public int StudentId { get; } = studentId;
    public HomeworkCompletionStatus CompletionStatus { get; } = completionStatus;
}
