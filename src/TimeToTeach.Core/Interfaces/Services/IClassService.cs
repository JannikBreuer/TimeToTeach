using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Services;

namespace TimeToTeach.Core.Interfaces.Services;

public interface IClassService
{
    Task<Result<IList<Class>>> GetListBySubjectAsync(string subjectName, Guid teacherId);

    Task<Result<Class>> CreateAsync(string name, string subjectName, Guid teacherId);

    Task<Result> DeleteAsync(string name, Guid subjectId);

    Task DeleteClassesAsync(IList<Class> classesToDelete);
}
