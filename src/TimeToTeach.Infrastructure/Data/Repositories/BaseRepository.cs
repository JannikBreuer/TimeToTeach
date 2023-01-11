using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class BaseRepository<TEntity> : IBaseRepository<TEntity>
    where TEntity : class, IBaseEntity
{
    protected readonly DbSet<TEntity> DbSet;

    public BaseRepository(TimeToTeachContext dbContext)
    {
        this.DbSet = dbContext.Set<TEntity>();
    }

    public void Delete(TEntity entity)
    {
        this.DbSet.Remove(entity);
    }

    public async Task AddRangeAsync(IEnumerable<TEntity> entities)
    {
        await this.DbSet.AddRangeAsync(entities);
    }

    public async Task AddAsync(TEntity entity)
    {
        await this.DbSet.AddAsync(entity);
    }

    public async Task<IList<TEntity>> FindMultipleAsync(Expression<Func<TEntity, bool>> expression)
    {
        return await this.DbSet.Where(expression).ToListAsync();
    }

    public async Task<IList<TEntity>> GetAllAsync()
    {
        return await this.DbSet.ToListAsync();
    }

    public async Task<TEntity> GetByIdAsync(Guid id)
    {
        return await this.DbSet.FirstAsync(x => x.Id == id);
    }
}
