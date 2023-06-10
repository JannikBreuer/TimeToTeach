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

    public async Task<List<Grade>> GetGradesWithTypeFromClassAndSubjectAsync(GradeType gradeType, Guid subjectId, Guid classId, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking)
            .Where(x => x.CourseGradeEntry.ClassId == classId && x.CourseGradeEntry.SubjectId == subjectId && x.CourseGradeEntry.Type == gradeType)
            .ToListAsync();
    }
}