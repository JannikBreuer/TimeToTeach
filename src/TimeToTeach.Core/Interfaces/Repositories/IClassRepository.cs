using System.Linq.Expressions;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface IClassRepository : IBaseRepository<Class>
{
    Task<Class> FindIncludeStudentsAsync(Expression<Func<Class, bool>> expression, bool asNoTracking);
}
