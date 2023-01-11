using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class TeacherRepository : BaseRepository<Teacher>, ITeacherRepository
{
    public TeacherRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }
    
    public async Task<Teacher> GetByEmailAsync(string email)
    {
        return await this.DbSet.FirstAsync(x => x.Email == email);
    }
}
