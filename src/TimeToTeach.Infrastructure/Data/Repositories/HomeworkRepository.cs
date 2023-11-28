using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class HomeworkRepository(TimeToTeachContext dbContext) : BaseRepository<Homework>(dbContext), IHomeworkRepository
{
    public async Task<List<Homework>> FindMultipleIncludeStudentHomeworkAsync(Expression<Func<Homework, bool>> expression, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking)
            .Include(x => x.StudentHomeworks)
            .Where(expression)
            .ToListAsync();
    }
}
