using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Homework;

namespace TimeToTeach.Core.Interfaces.Services
{
    public interface IHomeworkService
    {
        Task<List<Homework>> UpdateHomeworkListAsync(Course course, int teacherId, List<Homework> existingHomeworks,
            List<UpdatedPlannedHomework> updatedHomeworks,
            List<NewPlannedHomework> newPlannedHomeworks);

        Task<List<Homework>> CreateNewPlannedHomeworksAsync(List<NewPlannedHomework> newPlannedHomeworks,
            Course course, int teacherId);
        
        Task<List<DueHomework>> GetDueHomeworksAsync(int courseId, DateOnly date, int hour, bool asNoTracking);

        Task<Result<Dictionary<HomeworkCompletionStatus, int>>> GetHomeworkStatisticAsync(int teacherId, int studentId,
            int courseId, DateOnly from, DateOnly to);
    }
}
