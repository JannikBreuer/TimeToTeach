using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class GradeRepository : BaseRepository<Grade>, IGradeRepository
{
    public GradeRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }
}