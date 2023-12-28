using System.Linq.Expressions;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface IPerformanceRepository : IBaseRepository<Performance>
{
    Task<List<Grade>> GetGradesWithType(int teacherId, GradeType gradeType, int courseId, DateOnly from, DateOnly to, bool asNoTracking);
    
    Task<IList<Performance>> FindMultipleIncludeGradesAsync(Expression<Func<Performance, bool>> expression, bool asNoTracking);

    Task<Performance?> FindIncludeGradesAndCourseAsync(Expression<Func<Performance, bool>> expression, bool asNoTracking);
}