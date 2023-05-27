using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface IGradeRepository : IBaseRepository<Grade>
{
    Task<IList<Grade>> GetGradesWithTypeFromClassAndSubjectAsync(Guid classId, Guid subjectId, GradeType gradeType, Guid teacherId, bool asNoTracking);

    Task<IList<Grade>> GetGradesWithTypeFromClassAndSubjectAsync(Guid classId, Guid subjectId, GradeType gradeType, Guid teacherId, DateTime from, DateTime to);
}
