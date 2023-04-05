using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Services;

namespace TimeToTeach.Core.Interfaces.Services;

public interface IStudentService
{
    Task<Result<Student>> RemoveClassFromStudentAsync(string className, Guid studentId, Guid teacherId);

    Task<Result> DeleteAsync(Guid studentId, Guid teacherId);

    Task<Result> DeleteRangeAsync(List<Guid> studentIds, Guid teacherId);

    Task<Result<Student>> AddClassToStudentAsync(string className, Guid studentId, Guid teacherId);

    Task<Result<Student>> CreateStudentAsync(CreateStudent request);

    Task<IList<Student>> GetListIncludeClassesAsync(Guid teacherId);

    Task<Result<Student>> UpdateStudentAsync(UpdateStudent request);

    Task<IList<Student>> GetListByClassNameAsync(string className, Guid teacherId);
}
