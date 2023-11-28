using System.Linq.Expressions;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface IHomeworkRepository : IBaseRepository<Homework>
{
    Task<List<Homework>> FindMultipleIncludeStudentHomeworkAsync(Expression<Func<Homework, bool>> expression, bool asNoTracking);
}
