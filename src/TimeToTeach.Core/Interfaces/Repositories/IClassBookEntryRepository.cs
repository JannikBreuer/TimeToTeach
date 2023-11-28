using System.Linq.Expressions;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface IClassBookEntryRepository : IBaseRepository<ClassBookEntry>
{ 
    Task<ClassBookEntry?> FindIncludeHomeworksAndStudentAttendancesAsync(Expression<Func<ClassBookEntry, bool>> expression, bool asNoTracking);
}
