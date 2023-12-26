using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Class;

namespace TimeToTeach.Core.Interfaces.Services;

public interface IClassService
{
    Task<Result<IList<Class>>> GetList(int teacherId);

    Task<Result<Class>> GetByNameAsync(string className, int teacherId);

    Task<Result<Class>> CreateAsync(string name, int teacherId, IList<string> subjectNames, IList<GradeWeightModel> gradeWeights, IList<int> studentIds);

    Task DeleteAsync(string name, int teacherId);
    
    Task<Result<Class>> UpdateClassAsync(UpdateClass request);

    Task<Result<IList<Student>>> GetStudentsFromClass(string className, int teacherId);
}
