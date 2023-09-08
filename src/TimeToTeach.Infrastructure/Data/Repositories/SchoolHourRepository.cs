using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class SchoolHourRepository : BaseRepository<SchoolHour>, ISchoolHourRepository
{
    public SchoolHourRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }
}
