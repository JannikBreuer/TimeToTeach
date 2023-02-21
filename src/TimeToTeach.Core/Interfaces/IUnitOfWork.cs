using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Core.Interfaces;

public interface IUnitOfWork
{
    IIdentityUserRepository IdentityUserRepository { get; }
    ITeacherRepository TeacherRepository { get; }
    IGradeRepository GradeRepository { get; }
    IClassRepository ClassRepository { get; }
    ISubjectRepository SubjectRepository { get; }
    IStudentRepository StudentRepository { get; }

    Task<int> SaveChangesAsync();
}
