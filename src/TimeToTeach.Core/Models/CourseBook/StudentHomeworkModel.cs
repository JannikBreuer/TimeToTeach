using TimeToTeach.Core.Models.Homework;

namespace TimeToTeach.Core.Models.CourseBook;

public class StudentHomeworkModel(Guid studentId, HomeworkCompletionStatus completionStatus)
{
    public Guid StudentId { get; } = studentId;
    public HomeworkCompletionStatus CompletionStatus { get; } = completionStatus;
}
