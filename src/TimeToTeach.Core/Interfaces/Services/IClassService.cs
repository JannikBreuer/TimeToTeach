using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Interfaces.Services;

public interface IClassService
{
    Task<Result<IList<Class>>> GetList(Guid teacherId);

    Task<Result<Class>> GetByNameAsync(string className, Guid teacherId);

    Task<Result<Class>> CreateAsync(string name, Guid teacherId, IList<string> subjectNames, IList<GradeWeightingModel> gradeWeights, IList<Guid> studentIds);

    Task DeleteAsync(string name, Guid teacherId);

    Task DeleteClassesAsync(IList<Class> classesToDelete);

    Task<Result<Class>> UpdateClassAsync(UpdateClass request);

    Task<Result<IList<Student>>> GetStudentsFromClass(string className, Guid teacherId);
}
