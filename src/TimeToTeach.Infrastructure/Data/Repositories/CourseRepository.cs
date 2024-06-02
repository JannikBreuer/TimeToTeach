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

    public async Task<Course?> FindIncludeClassAndGradeWeightsAsync(Expression<Func<Course, bool>> expression, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking).Include(x => x.Class).ThenInclude(x => x.GradeWeights).FirstOrDefaultAsync(expression);
    }
    
    public async Task<Course?> FindIncludeClassAndSubjectAsync(Expression<Func<Course, bool>> expression, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking).Include(x => x.Class).Include(x => x.Subject).FirstOrDefaultAsync(expression);
    }

    public async Task<List<Course>> FindMultipleIncludeClassAndSubjectAsync(Expression<Func<Course, bool>> expression, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking).Include(x => x.Class).Include(x => x.Subject).Where(expression).ToListAsync();
    }
    
    public async Task<Course?> FindIncludeScheduleAsync(Expression<Func<Course, bool>> expression, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking).Include(x => x.Class).FirstOrDefaultAsync(expression);
    }

    public async Task<Course?> FindIncludeClassWithStudents(Expression<Func<Course, bool>> expression)
    {
        return await this.GetQueryable(true)
            .Include(x => x.Class)
            .ThenInclude(c => c.Students)
            .SingleOrDefaultAsync(expression);
    }
}
