using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class CourseRepository : BaseRepository<Course>, ICourseRepository
{

    public CourseRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }

    public async Task<Course?> FindIncludeClassAsync(Expression<Func<Course, bool>> expression, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking).Include(x => x.Class).FirstOrDefaultAsync(expression);
    }
}
