using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class GradeWeightingRepository : BaseRepository<GradeWeighting>, IGradeWeightingRepository
{
    public GradeWeightingRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }
}
