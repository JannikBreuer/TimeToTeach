using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Core.Interfaces;

public interface IUnitOfWork
{
    IIdentityUserRepository IdentityUserRepository { get; }
    IUserProfileRepository UserProfileRepository { get; }
    IGradeRepository GradeRepository { get; }
    IClassRepository ClassRepository { get; }
    ISubjectRepository SubjectRepository { get; }

    Task<int> SaveChanges();
}
