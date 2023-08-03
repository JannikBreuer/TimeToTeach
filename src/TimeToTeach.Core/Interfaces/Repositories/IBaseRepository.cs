using System.Linq.Expressions;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface IBaseRepository<TEntity> where TEntity : IBaseEntity
{
    Task<int> DeleteWhereAsync(Expression<Func<TEntity, bool>> expression);

    void DeleteRange(IList<TEntity> entities);
    
    void Delete(TEntity entity);

    Task<List<TEntity>> AddRangeAsync(List<TEntity> entities);

    Task<TEntity> AddAsync(TEntity entity);

    Task<IList<TEntity>> FindMultipleAsync(Expression<Func<TEntity, bool>> expression, bool asNoTracking);

    Task<TEntity?> FindAsync(Expression<Func<TEntity, bool>> expression, bool asNoTracking);

    Task<bool> AnyAsync(Expression<Func<TEntity, bool>> expression);

    public Task<IList<TEntity>> GetAllAsync(bool asNoTracking);

    public Task<TEntity> GetByIdAsync(Guid id, bool asNoTracking);

    TEntity Update(TEntity entity);
}
