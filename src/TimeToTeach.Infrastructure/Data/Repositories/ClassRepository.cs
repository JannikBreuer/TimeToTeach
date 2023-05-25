using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class ClassRepository: BaseRepository<Class>, IClassRepository
{
    public ClassRepository(TimeToTeachContext dbContext) : base(dbContext)
    {

    }

    public async Task<Class> FindIncludeStudents(Expression<Func<Class, bool>> expression, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking)
            .Include(x => x.Students)
            .FirstOrDefaultAsync(expression);
    }
    
    public async Task<Class> FindIncludeGradeWeights(Expression<Func<Class, bool>> expression, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking)
            .Include(x => x.GradeWeights)
            .FirstOrDefaultAsync(expression);
    }

    public async Task<Class> FindIncludeStudentsAndGradeWeightsAsync(Expression<Func<Class, bool>> expression, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking)
            .Include(x => x.Students)
            .Include(x => x.GradeWeights)
            .FirstOrDefaultAsync(expression);
    }

    public async Task<IList<Class>> FindMultipleIncludeGradeWeightsAsync(Expression<Func<Class, bool>> expression, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking)
            .Include(x => x.GradeWeights)
            .Where(expression)
            .ToListAsync();
    }

    public async Task<IList<Grade>> GetGradesWithTypeFromClassWithSubjectAsync(Guid classId, Guid subjectId, GradeType gradeType, Guid teacherId, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking)
            .Include(x => x.Grades)
            .Where(x => x.Id == classId && x.TeacherId == teacherId && x.Subjects.Any(s => s.Id == subjectId))
            .SelectMany(x => x.Grades)
            .Where(g => g.Type == gradeType && g.SubjectId == subjectId)
            .ToListAsync();
    }
}
