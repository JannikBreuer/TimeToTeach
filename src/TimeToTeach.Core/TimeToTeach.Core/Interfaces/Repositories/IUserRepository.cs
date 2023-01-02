using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface IUserRepository : IBaseRepository<User>
{
    Task<User> FindByUserNameAsync(string userName);
}
