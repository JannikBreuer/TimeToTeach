using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Entities;

public class StudentHomework : BaseEntity
{
    public Guid StudentId { get; set; }

    public Student Student { get; set; } = null!;

    public Guid HomeworkId { get; set; }

    public Homework Homework { get; set; } = null!;
    
    public HomeworkCompletionStatus CompletionStatus { get; set; }
}
