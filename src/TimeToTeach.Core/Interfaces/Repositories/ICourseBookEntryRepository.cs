using System.Linq.Expressions;
using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface ICourseBookEntryRepository : IBaseRepository<CourseBookEntry>
{ 
    Task<CourseBookEntry?> FindIncludeHomeworksAndStudentAttendancesAsync(Expression<Func<CourseBookEntry, bool>> expression, bool asNoTracking);
}
