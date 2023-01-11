using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface ITeacherRepository  : IBaseRepository<Teacher>
{
    Task<Teacher> GetByEmailAsync(string email);
}
