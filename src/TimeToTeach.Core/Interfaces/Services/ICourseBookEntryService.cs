using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.CourseBook;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ICourseBookEntryService
{
    Task<List<CourseBookEntryInfo>> GetAllCourseBookEntriesAsync(int courseId, int teacherId);
    
    Task<Result<CourseBookEntryModel>> UpdateAsync(UpdateCourseBookEntry request);

    Task DeleteAsync(int courseBookEntryId, int teacherId);

    Task<Result<CourseBookEntryModel>> CreateAsync(CreateCourseBookEntry request);

    Task<CourseBookEntryModel?> FindAsync(int teacherId, int courseBookEntryId);
}
