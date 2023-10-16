using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class CourseScheduleEntryRepository : BaseRepository<CourseScheduleEntry>, ICourseScheduleEntryRepository
{
    public CourseScheduleEntryRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }
}
