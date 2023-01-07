using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data;

public sealed class UnitOfWork : IUnitOfWork, IDisposable
{
    private readonly TimeToTeachContext timeToTeachContext;

    public IIdentityUserRepository IdentityUserRepository { get; }

    public UnitOfWork(TimeToTeachContext timeToTeachContext, IIdentityUserRepository identityUserRepository)
    {
        this.timeToTeachContext = timeToTeachContext;
        this.IdentityUserRepository = identityUserRepository;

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
