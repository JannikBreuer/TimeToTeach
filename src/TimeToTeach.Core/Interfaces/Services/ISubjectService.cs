using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Services;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ISubjectService
{
    Task<Result<Subject>> CreateSubjectAsync(string name, Guid teacherId);

    Task<IList<Subject>> GetListAsync(Guid teacherId);
}
