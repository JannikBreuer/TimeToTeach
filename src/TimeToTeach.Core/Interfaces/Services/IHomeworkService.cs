using TimeToTeach.Core.Models.CourseBook;

namespace TimeToTeach.Core.Interfaces.Services
{
    public interface IHomeworkService
    {
        Task<List<DueHomework>> GetDueHomeworksAsync(int courseId, DateOnly date, int hour, bool asNoTracking);
    }
}
