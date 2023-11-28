using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.ClassBook;

namespace TimeToTeach.Core.Interfaces.Services;

public interface IClassBookEntryService
{
    Task<ClassBookEntryModel?> FindAsync(Guid teacherId, Guid courseId, int hour, DateOnly date);
    
    Task<Result<ClassBookEntryModel>> UpdateAsync(UpdateClassBookEntry request);

    Task DeleteAsync(Guid classBookEntryId, Guid teacherId);

    Task<Result<ClassBookEntryModel>> CreateAsync(CreateClassBookEntry request);
}
