using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class StudentHomeworkRepository : BaseRepository<StudentHomework>, IStudentHomeworkRepository
{
    public StudentHomeworkRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }
}
