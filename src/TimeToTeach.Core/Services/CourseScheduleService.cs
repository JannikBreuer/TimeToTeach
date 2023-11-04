using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Services;

public class CourseScheduleService : ICourseScheduleService
{
    private readonly IUnitOfWork unitOfWork;

    public CourseScheduleService(IUnitOfWork unitOfWork)
    {
        this.unitOfWork = unitOfWork;
    }
    
    public async Task<List<CourseScheduleEntry>> GetCourseScheduleEntriesAsync(Guid courseScheduleId)
    {
        // Todo: Maybe add teacher Id to filter --> Have to join two or three tables to get it...
        return await this.unitOfWork.CourseScheduleEntryRepository
            .FindMultipleAsync(x =>  x.CourseScheduleId == courseScheduleId, asNoTracking: true);
    }

    public async Task<CourseSchedule?> FindCourseScheduleAsync(Guid teacherId, Guid courseId)
    {
        return await this.unitOfWork.CourseScheduleRepository
            .FindIncludeCourseScheduleEntriesAsync(x => x.Course.TeacherId == teacherId && x.CourseId == courseId, asNoTracking: true);
    }

    public async Task<CourseSchedule> GetOrCreateCoursesScheduleAsync(Guid teacherId, Guid courseId)
    {
        var courseSchedule = await this.FindCourseScheduleAsync(teacherId, courseId);

        if (courseSchedule != null)
        {
            return courseSchedule;
        }

        // Todo: Check if there is a better solution then using datetime.utcnow
        return (await this.CreateCourseScheduleAsync(teacherId, courseId, DateOnly.FromDateTime(DateTime.UtcNow))).Value!;
    }

    public async Task<Result<CourseSchedule>> CreateCourseScheduleAsync(Guid teacherId, Guid courseId, DateOnly startDate)
    {
        var existingCourse = await this.unitOfWork.CourseRepository.FindIncludeScheduleAsync(x => x.TeacherId == teacherId && x.Id == courseId, asNoTracking: true);
        
        if (existingCourse == null)
        {
            return new Result<CourseSchedule>(ResultStatus.Invalid, $"Couldn't find the course with the id '{courseId}'.");
        }

        if (existingCourse.CourseSchedule != null)
        {
            return new Result<CourseSchedule>(ResultStatus.Conflict,
                $"A course schedule for the course with the id '{courseId}' already exist.");  
        }

        var newCourseSchedule = new CourseSchedule
        {
            StartDate = startDate,
            CourseId = courseId
        };

        var newEntry = await this.unitOfWork.CourseScheduleRepository.AddAsync(newCourseSchedule);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<CourseSchedule>(newEntry);
    }

    public async Task<Result<List<CourseScheduleEntry>>> CreateCourseScheduleEntriesAsync(CreateCourseScheduleEntries request)
    {
        var existingCourseSchedule = await this.unitOfWork.CourseScheduleRepository.FindAsync(x => x.CourseId == request.CourseId, true);

        if (existingCourseSchedule == null)
        {
            return new Result<List<CourseScheduleEntry>>(ResultStatus.Invalid, $"Couldn't find the course schedule entry for the course with the id '{request.CourseId}'.");
        }
        
        var existingScheduleEntries = await this.unitOfWork.CourseScheduleEntryRepository
            .FindMultipleAsync(x => x.CourseSchedule.CourseId == request.CourseId && x.Cycle == request.Cycle && x.DayOfWeek == request.DayOfWeek && request.Hours.Contains(x.Hour), asNoTracking: true);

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

    public async Task DeleteCourseScheduleDayAsync(Guid teacherId, Guid courseId, DayOfWeek dayOfWeek, int? cycle)
    {
        await this.unitOfWork.CourseScheduleEntryRepository.DeleteWhereAsync(x => x.CourseSchedule.Course.TeacherId == teacherId && x.CourseSchedule.CourseId == courseId && x.DayOfWeek == dayOfWeek && x.Cycle == cycle);

        await this.unitOfWork.SaveChangesAsync();
    }

    public async Task<Result<CourseSchedule>> UpdateCourseScheduleAsync(Guid teacherId, Guid courseId, DateOnly updatedDate)
    {
        var existingCourseSchedule = await this.unitOfWork.CourseScheduleRepository.FindAsync(x => x.CourseId == courseId && x.Course.TeacherId == teacherId, false);

        if(existingCourseSchedule is null)
        {
            return new Result<CourseSchedule>(ResultStatus.NotFound, $"Couldn't find a schedule for the course '{courseId}'.");
        }

        existingCourseSchedule.StartDate = updatedDate;

        await this.unitOfWork.SaveChangesAsync();

        return new Result<CourseSchedule>(existingCourseSchedule);
    }

    public async Task DeleteCourseScheduleAsync(Guid teacherId, Guid courseId)
    {
        await this.unitOfWork.CourseScheduleRepository.DeleteWhereAsync(x => x.Course.TeacherId == teacherId && x.CourseId == courseId);
    }

    public static List<ScheduleDay> ConvertScheduleEntries(List<CourseScheduleEntry> scheduleEntries) 
    {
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
