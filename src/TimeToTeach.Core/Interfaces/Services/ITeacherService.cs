using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ITeacherService
{
    Task<Teacher> GetByEmailAsync(string email);
}
