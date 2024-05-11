using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class HomeworkRepository(TimeToTeachContext dbContext) : BaseRepository<Homework>(dbContext), IHomeworkRepository
{
    public async Task<List<Homework>> GetDueHomeworksAsync(int courseId, int hour, DateOnly date, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking)
            .Include(x => x.StudentHomeworks)
            .Include(x => x.HomeworkFiles)
            .Where(x => x.CourseBookEntry.CourseId == courseId && x.PlannedHour == hour && x.PlannedDate == date)
            .ToListAsync();
    }
}
