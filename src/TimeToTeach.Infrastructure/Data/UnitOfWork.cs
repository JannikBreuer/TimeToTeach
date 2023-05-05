using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data;

public sealed class UnitOfWork : IUnitOfWork, IDisposable
{
    private readonly TimeToTeachContext timeToTeachContext;

    public ITeacherRepository TeacherRepository { get; }

    public IGradeRepository GradeRepository { get; }

    public IClassRepository ClassRepository { get; }

    public ISubjectRepository SubjectRepository { get; }

    public IIdentityUserRepository IdentityUserRepository { get; }

    public IStudentRepository StudentRepository { get; }

    public IGradeWeightingRepository GradeWeightingRepository { get; }

    public UnitOfWork(TimeToTeachContext timeToTeachContext,
        IIdentityUserRepository identityUserRepository,
        ITeacherRepository teacherRepository,
        IGradeRepository gradeRepository,
        ISubjectRepository subjectRepository,
        IClassRepository classRepository,
        IStudentRepository studentRepository,
        IGradeWeightingRepository gradeWeightingRepository)
    {
        this.timeToTeachContext = timeToTeachContext;
        this.TeacherRepository = teacherRepository;
        this.IdentityUserRepository = identityUserRepository;
        this.GradeRepository = gradeRepository;
        this.SubjectRepository = subjectRepository;
        this.ClassRepository = classRepository;
        this.StudentRepository = studentRepository;
        this.GradeWeightingRepository = gradeWeightingRepository;
    }

    public async Task<int> SaveChangesAsync()
    {
        return await this.timeToTeachContext.SaveChangesAsync();
    }

    public void Dispose()
    {
        this.timeToTeachContext.Dispose();
    }
}
