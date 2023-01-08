using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data;

public sealed class UnitOfWork : IUnitOfWork, IDisposable
{
    private readonly TimeToTeachContext timeToTeachContext;

    public IUserProfileRepository UserProfileRepository { get; }

    public IGradeRepository GradeRepository { get; }

    public IClassRepository ClassRepository { get; }

    public ISubjectRepository SubjectRepository { get; }

    public IIdentityUserRepository IdentityUserRepository { get; }

    public UnitOfWork(TimeToTeachContext timeToTeachContext,
        IIdentityUserRepository identityUserRepository,
        IUserProfileRepository userProfileRepository,
        IGradeRepository gradeRepository,
        ISubjectRepository subjectRepository,
        IClassRepository classRepository)
    {
        this.timeToTeachContext = timeToTeachContext;
        this.UserProfileRepository = userProfileRepository;
        this.IdentityUserRepository = identityUserRepository;
        this.GradeRepository = gradeRepository;
        this.SubjectRepository = subjectRepository;
        this.ClassRepository = classRepository;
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
