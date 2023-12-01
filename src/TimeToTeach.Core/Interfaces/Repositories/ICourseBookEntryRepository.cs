using System.Linq.Expressions;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models.CourseBook;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface ICourseBookEntryRepository : IBaseRepository<CourseBookEntry>
{
    Task<List<CourseBookEntryInfo>> GetAllFromCourseAsync(Guid courseId);
    
    Task<CourseBookEntry?> FindIncludeHomeworksAndStudentAttendancesAsync(Expression<Func<CourseBookEntry, bool>> expression, bool asNoTracking);
}
