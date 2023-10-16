using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class CourseScheduleRepository : BaseRepository<CourseSchedule>, ICourseScheduleRepository
{
    public CourseScheduleRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }

    public async Task<CourseSchedule?> FindIncludeCourseScheduleEntriesAsync(Expression<Func<CourseSchedule, bool>> expression, bool asNoTracking)
    {
        return await this
            .GetQueryable(asNoTracking)
            .Include(x => x.CourseScheduleEntries)
            .FirstOrDefaultAsync(expression);
    }
}
