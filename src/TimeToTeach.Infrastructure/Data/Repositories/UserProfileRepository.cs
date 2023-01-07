using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class UserProfileRepository : BaseRepository<UserProfile>, IUserProfileRepository
{
    public UserProfileRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }
    
    public async Task<UserProfile> GetByEmailAsync(string email)
    {
        return await this.DbSet.FirstAsync(x => x.Email == email);
    }
}
