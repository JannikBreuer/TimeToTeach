using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface ISubjectRepository : IBaseRepository<Subject>
{
    Task<Subject> GetByNameAsync(string name);
}
