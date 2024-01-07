using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.CourseBook;
using TimeToTeach.Core.Models.Homework;

namespace TimeToTeach.Core.Interfaces.Services
{
    public interface IHomeworkService
    {
        Task<List<DueHomework>> GetDueHomeworksAsync(int courseId, DateOnly date, int hour, bool asNoTracking);

        Task<Result<Dictionary<HomeworkCompletionStatus, int>>> GetHomeworkStatisticAsync(int teacherId, int studentId,
            int courseId, DateOnly from, DateOnly to);
    }
}
