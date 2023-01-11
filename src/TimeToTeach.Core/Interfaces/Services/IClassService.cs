using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Services;

namespace TimeToTeach.Core.Interfaces.Services;

public interface IClassService
{
    Task<IList<Class>> GetListBySubjectAsync(Guid subjectId);

    Task<Result<Class>> CreateAsync(string name, Guid subjectId);
}
