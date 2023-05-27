using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class GradeRepository : BaseRepository<Grade>, IGradeRepository
{
    public GradeRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }
    
    public async Task<IList<Grade>> GetGradesWithTypeFromClassAndSubjectAsync(Guid classId, Guid subjectId, GradeType gradeType, Guid teacherId, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking)
            .Where(x => x.ClassId == classId && x.Class.TeacherId == teacherId && x.SubjectId == subjectId)
            .Where(g => g.Type == gradeType && g.SubjectId == subjectId)
            .ToListAsync();
    }
    
    public async Task<IList<Grade>> GetGradesWithTypeFromClassAndSubjectAsync(Guid classId, Guid subjectId, GradeType gradeType, Guid teacherId, DateTime from, DateTime to)
    {
        return await this.GetQueryable(false)
            .Where(x => x.ClassId == classId && x.Class.TeacherId == teacherId && x.SubjectId == subjectId && x.Type == gradeType && x.CreatedAt <= from && x.CreatedAt >= to)
            .ToListAsync();
    }
}