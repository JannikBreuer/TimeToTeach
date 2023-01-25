using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Services;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ISubjectService
{
    Task<Result<Subject>> CreateSubjectAsync(string name, Guid teacherId);

    Task<IList<Subject>> GetListAsync(Guid teacherId);

    Task<Subject> FindByNameAsync(string subjectName, Guid teacherId);

    Task<Result> DeleteAsync(string name, Guid teacherId);

    Task DeleteSubjectsAsync(IList<Subject> subjectsToDelete);

    Task<Result<Subject>> RenameSubjectAsync(string oldSubjectName, string newSubjectName, Guid teacherId);
}
