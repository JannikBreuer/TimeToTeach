using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public sealed class UserRepository : BaseRepository<User>, IUserRepository
{
    public UserRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }

    public async Task<User> FindByUserNameAsync(string userName)
    {
        return await this.DbSet.FirstOrDefaultAsync(x => x.UserName == userName);
    }
}
