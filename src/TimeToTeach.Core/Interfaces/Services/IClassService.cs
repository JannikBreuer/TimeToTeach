using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Services;

namespace TimeToTeach.Core.Interfaces.Services;

public interface IClassService
{
    Task<Result<IList<Class>>> GetListBySubjectAsync(string subjectName, Guid teacherId);

    Task<Result<Class>> CreateAsync(string name, string subjectName, Guid teacherId);

    Task<Result> DeleteAsync(string name, string subjectName, Guid teacherId);

    Task DeleteClassesAsync(IList<Class> classesToDelete);

    Task<Result<Class>> RenameClassAsync(string subjectName, string oldClassName, string newClassName, Guid teacherId);
}
