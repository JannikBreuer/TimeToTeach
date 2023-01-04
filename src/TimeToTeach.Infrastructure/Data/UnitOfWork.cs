using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data;

public sealed class UnitOfWork : IUnitOfWork, IDisposable
{
    private readonly TimeToTeachContext timeToTeachContext;

    public IUserRepository UserRepository { get; }

    public UnitOfWork(TimeToTeachContext timeToTeachContext, IUserRepository userRepository)
    {
        this.timeToTeachContext = timeToTeachContext;
        this.UserRepository = userRepository;

    }

    public async Task<int> SaveChanges()
    {
        return await this.timeToTeachContext.SaveChangesAsync();
    }

    public void Dispose()
    {
        this.timeToTeachContext.Dispose();
    }
}
