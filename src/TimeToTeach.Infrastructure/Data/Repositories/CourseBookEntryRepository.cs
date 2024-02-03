using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;
using TimeToTeach.Core.Models.CourseBook;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class CourseBookEntryRepository : BaseRepository<CourseBookEntry>, ICourseBookEntryRepository
{
    public CourseBookEntryRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }

    public async Task<List<CourseBookEntryInfo>> GetAllFromCourseAsync(int courseId, int teacherId)
    {
        return await this.GetQueryable(true)
            .Where(x => x.CourseId == courseId && x.Course.TeacherId == teacherId)
            .Select(x => new CourseBookEntryInfo(x.Id, x.Title, x.Notes, x.Hour, x.Date)).ToListAsync();
    }

    public async Task<CourseBookEntry?> FindIncludeHomeworksAndStudentAttendancesAsync(Expression<Func<CourseBookEntry, bool>> expression, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking)
            .Include(x => x.StudentAttendances)
            .Include(x => x.PlannedHomeworks)
            .ThenInclude(x => x.HomeworkFiles)
            .Include(x => x.PlannedHomeworks)
            .ThenInclude(x => x.HomeworkFiles)
            .FirstOrDefaultAsync(expression);
    }
}
