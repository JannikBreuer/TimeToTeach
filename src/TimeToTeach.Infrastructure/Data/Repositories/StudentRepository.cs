using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class StudentRepository: BaseRepository<Student>, IStudentRepository
{
    public StudentRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }
}