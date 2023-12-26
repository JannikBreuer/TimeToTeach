using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Homework;

namespace TimeToTeach.Core.Entities;

public class StudentHomework : BaseEntity
{
    public int StudentId { get; set; }

    public Student Student { get; set; } = null!;

    public int HomeworkId { get; set; }

    public Homework Homework { get; set; } = null!;
    
    public HomeworkCompletionStatus CompletionStatus { get; set; }
}
