using System.Linq.Expressions;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface ICourseRepository : IBaseRepository<Course>
{
    Task<Course?> FindIncludeClassAndGradeWeightsAsync(Expression<Func<Course, bool>> expression, bool asNoTracking);

    Task<List<Course>> FindMultipleIncludeClassAndSubjectAsync(Expression<Func<Course, bool>> expression, bool asNoTracking);

    Task<Course?> FindIncludeClassAndSubjectAsync(Expression<Func<Course, bool>> expression, bool asNoTracking);

    Task<Course?> FindIncludeScheduleAsync(Expression<Func<Course, bool>> expression, bool asNoTracking);

    Task<Course?> FindIncludeClassWithStudents(Expression<Func<Course, bool>> expression);
}
