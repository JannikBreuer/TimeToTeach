using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.CourseBook;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ICourseBookEntryService
{
    Task<List<CourseBookEntryInfo>> GetAllCourseBookEntriesAsync(Guid courseId);
    
    Task<Result<CourseBookEntryModel>> UpdateAsync(UpdateCourseBookEntry request);

    Task DeleteAsync(Guid courseBookEntryId, Guid teacherId);

    Task<Result<CourseBookEntryModel>> CreateAsync(CreateCourseBookEntry request);

    Task<CourseBookEntryModel?> FindAsync(Guid teacherId, Guid courseBookEntryId);
}
