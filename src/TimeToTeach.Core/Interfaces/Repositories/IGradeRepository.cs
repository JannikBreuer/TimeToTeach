using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface IGradeRepository : IBaseRepository<Grade>
{
    Task<List<Grade>> GetGradesWithTypeFromClassAndSubjectAsync(GradeType gradeType, Guid subjectId, Guid classId, bool asNoTracking);
}
