using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class ClassBookEntryRepository : BaseRepository<ClassBookEntry>, IClassBookEntryRepository
{
    public ClassBookEntryRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }

    public async Task<ClassBookEntry?> FindIncludeHomeworksAndStudentAttendancesAsync(Expression<Func<ClassBookEntry?, bool>> expression, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking)
            .Include(x => x.PlannedHomeworks)
            .Include(x => x.StudentAttendances)
            .FirstOrDefaultAsync(expression);
    }
}
