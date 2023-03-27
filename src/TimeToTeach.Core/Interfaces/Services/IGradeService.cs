using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Services;

namespace TimeToTeach.Core.Interfaces.Services;

public interface IGradeService
{
    public Task<Result<IList<Grade>>> GetFromStudentClassAndGradeTypeAsync(Guid studentId, string className, GradeType gradeType, Guid teacherId);
}
