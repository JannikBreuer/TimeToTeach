using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class ClassBookEntryRepository : BaseRepository<ClassBookEntry>, IClassBookEntryRepository
{
    public ClassBookEntryRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }
}
