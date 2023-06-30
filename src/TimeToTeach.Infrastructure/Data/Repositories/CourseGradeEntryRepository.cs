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

    public async Task<List<Grade>> GetGradesWithType(Guid teacherId, GradeType gradeType, Guid subjectId, Guid classId, DateOnly from, DateOnly to, bool asNoTracking)
    {   
        return await this.GetQueryable(asNoTracking)
            .Include(x => x.Grades)
            .Where(x => x.Class.TeacherId == teacherId && x.Type == gradeType && x.SubjectId == subjectId && x.ClassId == classId && x.CreateAtFilterDate >= from && x.CreateAtFilterDate <= to)
            .SelectMany(x => x.Grades).ToListAsync();
    }

    public async Task<IList<CourseGradeEntry>> FindMultipleIncludeGradesAsync(Expression<Func<CourseGradeEntry, bool>> expression, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking).Include(x => x.Grades).Where(expression).ToListAsync();
    }

    public async Task<CourseGradeEntry?> FindIncludeGradesAsync(Expression<Func<CourseGradeEntry, bool>> expression, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking).Include(x => x.Grades).FirstOrDefaultAsync(expression);
    }
}