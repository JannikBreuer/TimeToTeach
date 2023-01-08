using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class SubjectRepository: BaseRepository<Subject>, ISubjectRepository
{
    public SubjectRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }
}