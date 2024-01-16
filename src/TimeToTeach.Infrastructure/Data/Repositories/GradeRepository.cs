using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class GradeRepository : BaseRepository<Grade>, IGradeRepository
{
    public GradeRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }
    
    public async Task<List<Grade>> GetGradesByTypeAndStudentAsync(GradeType gradeType, int courseId, int studentId, DateOnly from, DateOnly to)
    {
        return await this.GetQueryable(true)
            .Where(x => x.StudentId == studentId && x.Performance.CourseId == courseId && x.Performance.Type == gradeType && x.Performance.CreatedAtFilterDate >= from &&
                        x.Performance.CreatedAtFilterDate <= to)
            .ToListAsync();
    }
}