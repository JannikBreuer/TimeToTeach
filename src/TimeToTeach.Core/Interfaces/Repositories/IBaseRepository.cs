using System.Linq.Expressions;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface IBaseRepository<TEntity> where TEntity : IBaseEntity
{
    void Delete(TEntity entity);

    void DeleteRange(IList<TEntity> entities);

    Task<int> DeleteWhereAsync(Expression<Func<TEntity, bool>> expression);

    Task AddRangeAsync(IEnumerable<TEntity> entities);

    Task AddAsync(TEntity entity);

    Task<IList<TEntity>> FindMultipleAsync(Expression<Func<TEntity, bool>> expression, bool asNoTracking);

    Task<TEntity> FindAsync(Expression<Func<TEntity, bool>> expression, bool asNoTracking);

    Task<bool> AnyAsync(Expression<Func<TEntity, bool>> expression);

    public Task<IList<TEntity>> GetAllAsync(bool asNoTracking);

    public Task<TEntity> GetByIdAsync(Guid id, bool asNoTracking);

    TEntity Update(TEntity entity);
}
