using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models.Homework;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface IStudentHomeworkRepository : IBaseRepository<StudentHomework>
{
    Task<Dictionary<HomeworkCompletionStatus, int>> GetStudentHomeworkStatistic(int studentId, int courseId,
        DateOnly from, DateOnly to);
}
