using System.Linq.Expressions;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface ICourseGradeEntryRepository : IBaseRepository<CourseGradeEntry>
{
    Task<CourseGradeEntry> FindCourseGradeIncludeGradesAsync(Expression<Func<CourseGradeEntry, bool>> expression);
}