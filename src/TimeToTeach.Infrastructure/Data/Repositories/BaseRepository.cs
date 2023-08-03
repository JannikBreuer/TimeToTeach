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

    public async Task<int> DeleteWhereAsync(Expression<Func<TEntity, bool>> expression)
    {
        return await this.DbSet.Where(expression).ExecuteDeleteAsync();
    }

    public void Delete(TEntity entity)
    {
        this.DbSet.Remove(entity);
    }

    public void DeleteRange(IList<TEntity> entities)
    {
        this.DbSet.RemoveRange(entities);
    }

    public async Task<List<TEntity>> AddRangeAsync(List<TEntity> entities)
    {
        await this.DbSet.AddRangeAsync(entities);

        return entities.ToList();
    }

    public async Task<TEntity> AddAsync(TEntity entity)
    {
        return (await this.DbSet.AddAsync(entity)).Entity;
    }

    public async Task<TEntity?> FindAsync(Expression<Func<TEntity, bool>> expression, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking).FirstOrDefaultAsync(expression);
    }

    public async Task<bool> AnyAsync(Expression<Func<TEntity, bool>> expression)
    {
        return await this.DbSet.AnyAsync(expression);
    }

    public async Task<IList<TEntity>> FindMultipleAsync(Expression<Func<TEntity, bool>> expression, bool asNoTracking)
    {
        return await this.DbSet.Where(expression).ToListAsync();
    }

    public async Task<IList<TEntity>> GetAllAsync(bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking).ToListAsync();
    }

    public async Task<TEntity> GetByIdAsync(Guid id, bool asNoTracking)
    {
        return await this.GetQueryable(asNoTracking).FirstAsync(x => x.Id == id);
    }

    public TEntity Update(TEntity entity)
    {
        return this.DbSet.Update(entity).Entity;
    }

    protected IQueryable<TEntity> GetQueryable(bool asNoTracking)
    {
        return asNoTracking ? this.DbSet.AsNoTracking() : this.DbSet.AsTracking();
    }
}
