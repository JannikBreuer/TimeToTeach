using TimeToTeach.Core.Entities;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface IIdentityUserRepository : IBaseRepository<IdentityUser>
{
    Task<IdentityUser?> FindByEmailAsync(string email);

    Task<IdentityUser?> FindByEmailIncludeTeacherProfileAsync(string email);
}
