using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface IUserProfileRepository  : IBaseRepository<UserProfile>
{
    Task<UserProfile> GetByEmailAsync(string email);
}
