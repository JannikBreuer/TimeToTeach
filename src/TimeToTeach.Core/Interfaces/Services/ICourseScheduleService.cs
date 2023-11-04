using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ICourseScheduleService
{
    Task<CourseSchedule?> FindCourseScheduleAsync(Guid teacherId, Guid courseId);
    
    Task<List<CourseScheduleEntry>> GetCourseScheduleEntriesAsync(Guid courseScheduleId);

    Task<CourseSchedule> GetOrCreateCoursesScheduleAsync(Guid teacherId, Guid courseId);
    
    Task<Result<List<CourseScheduleEntry>>> CreateCourseScheduleEntriesAsync(CreateCourseScheduleEntries request);
    
    Task<Result<CourseSchedule>> CreateCourseScheduleAsync(Guid teacherId, Guid courseId, DateOnly startDate);

    Task DeleteCourseScheduleDayAsync(Guid teacherId, Guid courseId, DayOfWeek dayOfWeek, int? cycle);

    Task DeleteCourseScheduleAsync(Guid teacherId, Guid courseId);

    Task<Result<CourseSchedule>> UpdateCourseScheduleAsync(Guid teacherId, Guid courseId, DateOnly updatedDate);
}
