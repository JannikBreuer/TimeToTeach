using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Schedule;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ICourseScheduleService
{
    Task<CourseSchedule?> FindCourseScheduleAsync(int teacherId, int scheduleId);

    Task<CourseSchedule> GetOrCreateCoursesScheduleAsync(int teacherId, int courseId, bool multiWeekSchedule);
    
    Task<Result<List<CourseScheduleEntry>>> CreateCourseScheduleEntriesAsync(CreateCourseScheduleEntries request);

    Task<CourseSchedule> GetActiveCourseScheduleOrCreateAsync(int teacherId, int courseId);
    
    Task<Result<CourseSchedule>> CreateCourseScheduleAsync(int teacherId, int courseId, DateOnly startDate, bool multiWeekSchedule, bool isActive);

    Task DeleteCourseScheduleDayAsync(int teacherId, int scheduleId, DayOfWeek dayOfWeek, int? cycle);

    Task DeleteCourseScheduleAsync(int teacherId, int scheduleId);

    Task<Result<CourseSchedule>> UpdateCourseScheduleStartDateAsync(int teacherId, int scheduleId, DateOnly updatedDate);

    Task<Result<CourseSchedule>> UpdateCourseScheduleStatusAsync(int teacherId, int scheduleId, bool newStatus);
}
