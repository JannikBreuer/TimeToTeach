using System.Linq.Expressions;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface ISubjectRepository : IBaseRepository<Subject>
{
    Task<IList<Subject>> FindMultipleIncludeClassesAsync(Expression<Func<Subject, bool>> expression);

    Task<Subject?> FindIncludeClassesAsync(Expression<Func<Subject, bool>> expression);

    Task<Subject> GetByNameAsync(string name);
}
