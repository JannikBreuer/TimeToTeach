using System.Linq.Expressions;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface ICourseGradeEntryRepository : IBaseRepository<CourseGradeEntry>
{
    Task<IList<CourseGradeEntry>> FindMultipleIncludeGradesAsync(Expression<Func<CourseGradeEntry, bool>> expression, bool asNoTracking);

    Task<CourseGradeEntry?> FindIncludeGradesAsync(Expression<Func<CourseGradeEntry, bool>> expression, bool asNoTracking);
}