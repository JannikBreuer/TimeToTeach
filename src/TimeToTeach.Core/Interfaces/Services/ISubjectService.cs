using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Services;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ISubjectService
{
    Task<Result<Subject>> CreateSubjectAsync(string name, int teacherId);

    Task<IList<Subject>> GetListAsync(int teacherId);

    Task<Result<Subject>> GetByNameAsync(string subjectName, int teacherId);

    Task DeleteAsync(string name, int teacherId);

    Task<Result<Subject>> RenameSubjectAsync(string oldSubjectName, string newSubjectName, int teacherId);
}
