namespace TimeToTeach.Core.Models.Homework;

public class StudentHomeworkModel(int studentId, HomeworkCompletionStatus completionStatus)
{
    public int StudentId { get; } = studentId;
    public HomeworkCompletionStatus CompletionStatus { get; } = completionStatus;
}
