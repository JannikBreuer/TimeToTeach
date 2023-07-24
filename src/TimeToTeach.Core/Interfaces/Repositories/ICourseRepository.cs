using System.Linq.Expressions;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface ICourseRepository : IBaseRepository<Course>
{
    Task<Course?> FindIncludeClassAsync(Expression<Func<Course, bool>> expression, bool asNoTracking);
}
