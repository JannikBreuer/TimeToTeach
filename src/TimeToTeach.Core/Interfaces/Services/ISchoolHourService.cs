using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ISchoolHourService
{
    Task<List<ClassBookEntry>> GetListAsync(DateOnly from, DateOnly to, Guid courseId, Guid teacherId);
}
