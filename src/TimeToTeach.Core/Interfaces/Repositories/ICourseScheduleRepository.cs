using System.Linq.Expressions;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface ICourseScheduleRepository : IBaseRepository<CourseSchedule>
{
    Task<CourseSchedule?> FindIncludeCourseScheduleEntriesAsync(Expression<Func<CourseSchedule, bool>> expression, bool asNoTracking);
}
