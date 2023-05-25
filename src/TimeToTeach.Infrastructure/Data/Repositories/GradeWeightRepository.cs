using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class GradeWeightRepository : BaseRepository<GradeWeight>, IGradeWeightRepository
{
    public GradeWeightRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }
}
