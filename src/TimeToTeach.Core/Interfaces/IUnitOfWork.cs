using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Core.Interfaces;

public interface IUnitOfWork
{
    IIdentityUserRepository IdentityUserRepository { get; }

    Task<int> SaveChanges();
}
