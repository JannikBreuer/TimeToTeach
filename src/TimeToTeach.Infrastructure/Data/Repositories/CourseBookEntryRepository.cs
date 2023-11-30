using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class CourseBookEntryRepository : BaseRepository<CourseBookEntry>, ICourseBookEntryRepository
{
    public CourseBookEntryRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }

    public async Task<CourseBookEntry?> FindIncludeHomeworksAndStudentAttendancesAsync(Expression<Func<CourseBookEntry?, bool>> expression, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking)
            .Include(x => x.PlannedHomeworks)
            .Include(x => x.StudentAttendances)
            .FirstOrDefaultAsync(expression);
    }
}
