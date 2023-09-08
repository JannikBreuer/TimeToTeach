using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class CourseGradeEntryRepository : BaseRepository<CourseGradeEntry>, ICourseGradeEntryRepository
{
    public CourseGradeEntryRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }

    public async Task<List<Grade>> GetGradesWithType(Guid teacherId, GradeType gradeType, Guid courseId, DateOnly from, DateOnly to, bool asNoTracking)
    {   
        return await this.GetQueryable(asNoTracking)
            .Include(x => x.Grades)
            .Where(x => x.Course.TeacherId == teacherId && x.Type == gradeType && x.CourseId == courseId && x.CreatedAtFilterDate >= from && x.CreatedAtFilterDate <= to)
            .SelectMany(x => x.Grades).ToListAsync();
    }

    public async Task<IList<CourseGradeEntry>> FindMultipleIncludeGradesAsync(Expression<Func<CourseGradeEntry, bool>> expression, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking).Include(x => x.Grades).Where(expression).ToListAsync();
    }

    public async Task<CourseGradeEntry?> FindIncludeGradesAndCourseAsync(Expression<Func<CourseGradeEntry, bool>> expression, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking).Include(x => x.Grades).Include(x => x.Course).FirstOrDefaultAsync(expression);
    }
}