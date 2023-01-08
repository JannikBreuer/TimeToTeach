using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class ClassRepository: BaseRepository<Class>, IClassRepository
{
    public ClassRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }
}
