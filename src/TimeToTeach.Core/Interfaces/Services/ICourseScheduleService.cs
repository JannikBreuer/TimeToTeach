using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ICourseScheduleService
{
    Task<CourseSchedule?> FindCourseScheduleAsync(Guid teacherId, Guid scheduleId);

    Task<CourseSchedule> GetOrCreateCoursesScheduleAsync(Guid teacherId, Guid courseId, bool multiWeekSchedule);
    
    Task<Result<List<CourseScheduleEntry>>> CreateCourseScheduleEntriesAsync(CreateCourseScheduleEntries request);

    Task<CourseSchedule> GetActiveCourseScheduleOrCreateAsync(Guid teacherId, Guid courseId);
    
    Task<Result<CourseSchedule>> CreateCourseScheduleAsync(Guid teacherId, Guid courseId, DateOnly startDate, bool multiWeekSchedule, bool isActive);

    Task DeleteCourseScheduleDayAsync(Guid teacherId, Guid scheduleId, DayOfWeek dayOfWeek, int? cycle);

    Task DeleteCourseScheduleAsync(Guid teacherId, Guid scheduleId);

    Task<Result<CourseSchedule>> UpdateCourseScheduleStartDateAsync(Guid teacherId, Guid scheduleId, DateOnly updatedDate);

    Task<Result<CourseSchedule>> UpdateCourseScheduleStatusAsync(Guid teacherId, Guid scheduleId, bool newStatus);
}
