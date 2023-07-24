using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Services;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ISubjectService
{
    Task<Result<Subject>> CreateSubjectAsync(string name, Guid teacherId);

    Task<IList<Subject>> GetListAsync(Guid teacherId);

    Task<Result<Subject>> GetByNameAsync(string subjectName, Guid teacherId);

    Task DeleteAsync(string name, Guid teacherId);

    Task<Result<Subject>> RenameSubjectAsync(string oldSubjectName, string newSubjectName, Guid teacherId);
}
