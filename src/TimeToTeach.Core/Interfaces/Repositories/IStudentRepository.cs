using System.Linq.Expressions;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface IStudentRepository : IBaseRepository<Student>
{
    Task<Student?> FindIncludeClassesAsync(Expression<Func<Student, bool>> expression, bool asNoTracking);

    Task<IList<Student>> FindMultipleIncludeClassesAsync(Expression<Func<Student, bool>> expression, bool asNoTracking);
}
