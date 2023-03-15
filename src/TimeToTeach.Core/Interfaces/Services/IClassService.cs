using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Services;

namespace TimeToTeach.Core.Interfaces.Services;

public interface IClassService
{
    Task<Result<IList<Class>>> GetList(Guid teacherId);

    Task<Result<Class>> CreateAsync(string name, Guid teacherId, string subjectName);

    Task<Result> DeleteAsync(string name, Guid teacherId);

    Task DeleteClassesAsync(IList<Class> classesToDelete);

    Task<Result<Class>> UpdateClassAsync(UpdateClass request);
}
