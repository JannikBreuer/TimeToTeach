using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class ClassRepository: BaseRepository<Class>, IClassRepository
{
    public ClassRepository(TimeToTeachContext dbContext) : base(dbContext)
    {

    }

    public async Task<Class> FindIncludeStudentsAsync(Expression<Func<Class, bool>> expression)
    {
        return await this.DbSet.Include(x => x.Students).FirstOrDefaultAsync(expression);
    }
}
