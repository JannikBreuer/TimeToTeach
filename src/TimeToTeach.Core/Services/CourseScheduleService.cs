using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Schedule;

namespace TimeToTeach.Core.Services;

public class CourseScheduleService : ICourseScheduleService
{
    private readonly IUnitOfWork unitOfWork;

    public CourseScheduleService(IUnitOfWork unitOfWork)
    {
        this.unitOfWork = unitOfWork;
    }
    
    public async Task<CourseSchedule?> FindCourseScheduleAsync(int teacherId, int scheduleId)
    {
        return await this.unitOfWork.CourseScheduleRepository
            .FindIncludeCourseScheduleEntriesAsync(x => x.Course.TeacherId == teacherId && x.Id == scheduleId, asNoTracking: true);
    }

    public async Task<CourseSchedule> GetOrCreateCoursesScheduleAsync(int teacherId, int courseId, bool multiWeekSchedule)
    {
        var courseSchedule = await this.unitOfWork.CourseScheduleRepository.FindIncludeCourseScheduleEntriesAsync(x => x.Course.TeacherId == teacherId && x.CourseId == courseId && x.IsMultiWeek == multiWeekSchedule, true);

        return courseSchedule ?? (await this.CreateCourseScheduleAsync(teacherId, courseId, DateOnly.FromDateTime(DateTime.UtcNow), multiWeekSchedule, false)).Value!;
    }

    public async Task<CourseSchedule> GetActiveCourseScheduleOrCreateAsync(int teacherId, int courseId)
    {
        var activeCourseSchedule = await this.unitOfWork.CourseScheduleRepository.FindIncludeCourseScheduleEntriesAsync(
            x => x.CourseId == courseId &&x.Course.TeacherId == teacherId && x.IsActive, true);

        return activeCourseSchedule ?? (await this.CreateCourseScheduleAsync(teacherId, courseId, DateOnly.FromDateTime(DateTime.UtcNow), false, true)).Value!;
    }

    public async Task<Result<CourseSchedule>> CreateCourseScheduleAsync(int teacherId, int courseId, DateOnly startDate, bool multiWeekSchedule, bool isActive)
    {
        var existingCourse = await this.unitOfWork.CourseRepository.FindIncludeScheduleAsync(x => x.TeacherId == teacherId && x.Id == courseId, asNoTracking: true);
        
        if (existingCourse == null)
        {
            return new Result<CourseSchedule>(ResultStatus.Invalid, $"Couldn't find the course with the id '{courseId}'.");
        }

        if (existingCourse.CourseSchedules != null)
        {
            return new Result<CourseSchedule>(ResultStatus.Conflict,
                $"A course schedule for the course with the id '{courseId}' already exist.");  
        }

        var newCourseSchedule = new CourseSchedule
        {
            StartDate = startDate,
            CourseId = courseId,
            IsActive = isActive,
            IsMultiWeek = multiWeekSchedule
        };

        var newEntry = await this.unitOfWork.CourseScheduleRepository.AddAsync(newCourseSchedule);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<CourseSchedule>(newEntry);
    }

    public async Task<Result<List<CourseScheduleEntry>>> CreateCourseScheduleEntriesAsync(CreateCourseScheduleEntries request)
    {
        var existingCourseSchedule = await this.unitOfWork.CourseScheduleRepository.FindAsync(x => x.Id == request.ScheduleId, true);

        if (existingCourseSchedule == null)
        {
            return new Result<List<CourseScheduleEntry>>(ResultStatus.Invalid, $"Couldn't find the course schedule with the id '{request.ScheduleId}'.");
        }
        
        var existingScheduleEntries = await this.unitOfWork.CourseScheduleEntryRepository
            .FindMultipleAsync(x => x.CourseScheduleId == request.ScheduleId && x.Cycle == request.Cycle && x.DayOfWeek == request.DayOfWeek && request.Hours.Contains(x.Hour), asNoTracking: true);

        if (existingScheduleEntries.Any())
        {
            return new Result<List<CourseScheduleEntry>>(ResultStatus.Conflict,
                $"A course schedule entry  for the day '{request.DayOfWeek}', the cycle '{request.Cycle}' already exist.");
        }

        var newCourseScheduleEntries = request.Hours.Select(x => 
            new CourseScheduleEntry
            {
                CourseScheduleId = existingCourseSchedule.Id,
                DayOfWeek = request.DayOfWeek,
                Hour = x,
                Cycle = request.Cycle
            }).ToList();

        var newEntries = await this.unitOfWork.CourseScheduleEntryRepository.AddRangeAsync(newCourseScheduleEntries);

        await this.unitOfWork.SaveChangesAsync();
        
        return new Result<List<CourseScheduleEntry>>(newEntries);
    }

    public async Task DeleteCourseScheduleDayAsync(int teacherId, int scheduleId, DayOfWeek dayOfWeek, int? cycle)
    {
        await this.unitOfWork.CourseScheduleEntryRepository.DeleteWhereAsync(x => x.CourseSchedule.Course.TeacherId == teacherId && x.CourseScheduleId == scheduleId && x.DayOfWeek == dayOfWeek && x.Cycle == cycle);

        await this.unitOfWork.SaveChangesAsync();
    }

    public async Task<Result<CourseSchedule>> UpdateCourseScheduleStartDateAsync(int teacherId, int scheduleId, DateOnly updatedDate)
    {
        var existingCourseSchedule = await this.unitOfWork.CourseScheduleRepository.FindAsync(x => x.Id == scheduleId && x.Course.TeacherId == teacherId, false);

        if(existingCourseSchedule is null)
        {
            return new Result<CourseSchedule>(ResultStatus.NotFound, $"Couldn't find a schedule with the id '{scheduleId}'.");
        }

        existingCourseSchedule.StartDate = updatedDate;

        await this.unitOfWork.SaveChangesAsync();

        return new Result<CourseSchedule>(existingCourseSchedule);
    }

    public async Task<Result<CourseSchedule>> UpdateCourseScheduleStatusAsync(int teacherId, int scheduleId, bool newStatus)
    {
        var existingCourseSchedules = await this.unitOfWork.CourseScheduleRepository.FindMultipleAsync(x => x.Id == scheduleId && x.Course.TeacherId == teacherId, false);

        var courseScheduleToUpdate = existingCourseSchedules.SingleOrDefault(x => x.Id == scheduleId);
        
        if(courseScheduleToUpdate is null)
        {
            return new Result<CourseSchedule>(ResultStatus.NotFound, $"Couldn't find a schedule with the id '{scheduleId}'.");
        }
        
        courseScheduleToUpdate.IsActive = newStatus;

        var otherSchedule = existingCourseSchedules.SingleOrDefault(x => x.Id != scheduleId);

        if (otherSchedule is not null)
        {
            otherSchedule.IsActive = !newStatus;
        }
        
        await this.unitOfWork.SaveChangesAsync();

        return new Result<CourseSchedule>(courseScheduleToUpdate);
    }

    public async Task DeleteCourseScheduleAsync(int teacherId, int scheduleId)
    {
        await this.unitOfWork.CourseScheduleRepository.DeleteWhereAsync(x => x.Course.TeacherId == teacherId && x.Id == scheduleId);
    }

    public static List<ScheduleDay> ConvertScheduleEntries(List<CourseScheduleEntry> scheduleEntries) 
    {
        if (scheduleEntries is null || scheduleEntries.Count == 0)
        {
            return new List<ScheduleDay>();
        }
        
        var groupedEntries = scheduleEntries
            .GroupBy(entry => new { entry.DayOfWeek, entry.Cycle })
            .Select(group => new
            {
                group.Key.DayOfWeek,
                group.Key.Cycle,
                Hours = group.Select(entry => entry.Hour).ToArray(),
            });

        return groupedEntries.Select(group => new ScheduleDay(group.Hours, group.DayOfWeek, group.Cycle)).ToList();
    }
}
