using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ICourseScheduleService
{
    Task<CourseSchedule?> FindCourseScheduleAsync(Guid teacherId, Guid courseId);
    
    Task<List<CourseScheduleEntry>> GetCourseScheduleEntriesAsync(Guid courseScheduleId);

    Task<Result<CourseScheduleEntry>> CreateCourseScheduleEntryAsync(CreateCourseScheduleEntry request);

    Task<Result<CourseSchedule>> CreateCourseSchedule(Guid teacherId, Guid courseId, DateOnly startDate);
    
    Task DeleteCourseScheduleEntryAsync(Guid teacherId, Guid courseScheduleEntryId);

    Task DeleteCourseScheduleAsync(Guid teacherId, Guid courseId);
}
