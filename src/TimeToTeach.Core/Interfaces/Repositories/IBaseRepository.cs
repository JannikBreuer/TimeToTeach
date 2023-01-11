using System.Linq.Expressions;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface IBaseRepository<TEntity> where TEntity : IBaseEntity
{
    void Delete(TEntity entity);

    Task AddRangeAsync(IEnumerable<TEntity> entities);

    Task AddAsync(TEntity entity);

    Task<IList<TEntity>> FindMultipleAsync(Expression<Func<TEntity, bool>> expression);

    public Task<IList<TEntity>> GetAllAsync();

    public Task<TEntity> GetByIdAsync(Guid id);
}
