using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ISchoolHourService
{
    Task<IList<SchoolHour>> GetListAsync(DateOnly from, DateOnly to, Guid courseId, Guid teacherId);
}
