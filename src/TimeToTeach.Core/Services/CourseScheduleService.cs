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

    public async Task<Result<CourseSchedule>> CreateCourseSchedule(Guid teacherId, Guid courseId, DateOnly startDate)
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

    public async Task<Result<CourseScheduleEntry>> CreateCourseScheduleEntryAsync(CreateCourseScheduleEntry request)
    {
        var existingCourseSchedule = await this.unitOfWork.CourseScheduleRepository.FindAsync(x => x.Id == request.CourseScheduleId, true);

        if (existingCourseSchedule == null)
        {
            return new Result<CourseScheduleEntry>(ResultStatus.Invalid, $"Couldn't find the course schedule entry with the id '{request.CourseScheduleId}'.");
        }
        
        var existingScheduleEntry = await this.unitOfWork.CourseScheduleEntryRepository
            .FindAsync(x => x.CourseScheduleId == request.CourseScheduleId && x.Cycle == request.Cycle && x.Hour == request.Hour && x.DayOfWeek == request.DayOfWeek, asNoTracking: true);

        if (existingScheduleEntry != null)
        {
            return new Result<CourseScheduleEntry>(ResultStatus.Conflict,
                $"A course schedule entry  for the day '{existingScheduleEntry.DayOfWeek.ToString()}', the hour '{existingScheduleEntry.Hour}' and the cycle '{existingScheduleEntry.Cycle}' already exist.");
        }

        var newCourseScheduleEntry = new CourseScheduleEntry
        {
            CourseScheduleId = request.CourseScheduleId,
            DayOfWeek = request.DayOfWeek,
            Hour = request.Hour,
            Cycle = request.Cycle
        };

        var newEntry = await this.unitOfWork.CourseScheduleEntryRepository.AddAsync(newCourseScheduleEntry);

        await this.unitOfWork.SaveChangesAsync();
        
        return new Result<CourseScheduleEntry>(newEntry);
    }

    public async Task DeleteCourseScheduleEntryAsync(Guid teacherId, Guid courseScheduleEntryId)
    {
        await this.unitOfWork.CourseScheduleEntryRepository.DeleteWhereAsync(x => x.Id == courseScheduleEntryId && x.CourseSchedule.Course.TeacherId == teacherId);

        await this.unitOfWork.SaveChangesAsync();
    }

    public async Task DeleteCourseScheduleAsync(Guid teacherId, Guid courseId)
    {
        await this.unitOfWork.CourseScheduleRepository.DeleteWhereAsync(x => x.Course.TeacherId == teacherId && x.CourseId == courseId);
    }
}
