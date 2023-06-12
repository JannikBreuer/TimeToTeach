using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public sealed class IdentityUserRepository : BaseRepository<IdentityUser>, IIdentityUserRepository
{
    public IdentityUserRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }

    public async Task<IdentityUser?> FindByEmailAsync(string email)
    {
        return await this.DbSet.FirstOrDefaultAsync(x => x.Email == email);
    }

    public async Task<IdentityUser?> FindByEmailIncludeTeacherProfileAsync(string email)
    {
        return await this.DbSet.Include(x => x.Teacher).FirstOrDefaultAsync(x => x.Email == email);
    }
}
