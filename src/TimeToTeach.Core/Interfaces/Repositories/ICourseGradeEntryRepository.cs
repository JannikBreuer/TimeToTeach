using System.Linq.Expressions;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface ICourseGradeEntryRepository : IBaseRepository<CourseGradeEntry>
{
    Task<List<Grade>> GetGradesWithType(Guid teacherId, GradeType gradeType, Guid courseId, DateOnly from, DateOnly to, bool asNoTracking);
    
    Task<IList<CourseGradeEntry>> FindMultipleIncludeGradesAsync(Expression<Func<CourseGradeEntry, bool>> expression, bool asNoTracking);

    Task<CourseGradeEntry?> FindIncludeGradesAndCourseAsync(Expression<Func<CourseGradeEntry, bool>> expression, bool asNoTracking);
}