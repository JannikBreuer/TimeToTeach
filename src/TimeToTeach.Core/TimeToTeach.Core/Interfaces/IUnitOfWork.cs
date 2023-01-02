using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Core.Interfaces;

public interface IUnitOfWork
{
    IUserRepository UserRepository { get; }

    Task<int> SaveChanges();
}
