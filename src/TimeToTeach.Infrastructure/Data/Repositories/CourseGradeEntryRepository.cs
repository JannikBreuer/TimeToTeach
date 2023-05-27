using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class CourseGradeEntryRepository : BaseRepository<CourseGradeEntry>, ICourseGradeEntryRepository
{
    public CourseGradeEntryRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }

    public async Task<CourseGradeEntry> FindCourseGradeIncludeGradesAsync(Expression<Func<CourseGradeEntry, bool>> expression)
    {
        return await this.DbSet.Include(x => x.Grades).FirstOrDefaultAsync(expression);
    }
}