using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Services;

public class SchoolHourService : ISchoolHourService
{
    private readonly IUnitOfWork unitOfWork;

    public SchoolHourService(IUnitOfWork unitOfWork)
    {
        this.unitOfWork = unitOfWork;
    }
    
    public async Task<List<CourseBookEntry>> GetListAsync(DateOnly from, DateOnly to, Guid courseId, Guid teacherId)
    {
        var schoolHours = await this.unitOfWork.CourseBookEntryRepository.FindMultipleAsync(x =>
                x.Course.TeacherId == teacherId && x.CourseId == courseId && DateOnly.FromDateTime(x.CreatedAt) >= from && DateOnly.FromDateTime(x.CreatedAt) <= to,
            asNoTracking: false);

        return schoolHours;
    }
    
    // public async Task<Result<SchoolHour>> CreateAsync()
    // {
    //     
    // }
}
