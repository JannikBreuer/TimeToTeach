using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface IHomeworkRepository : IBaseRepository<Homework>
{
    Task<List<Homework>> GetDueHomeworksAsync(Guid courseId, int hour, DateOnly date, bool asNoTracking);
}
