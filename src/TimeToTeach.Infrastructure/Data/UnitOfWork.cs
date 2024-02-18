using Microsoft.EntityFrameworkCore.Storage;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data;

public sealed class UnitOfWork : IUnitOfWork, IDisposable
{
    private readonly TimeToTeachContext timeToTeachContext;
    
    public ICourseScheduleRepository CourseScheduleRepository { get; }

    public ITeacherRepository TeacherRepository { get; }

    public IGradeRepository GradeRepository { get; }

    public IClassRepository ClassRepository { get; }

    public ISubjectRepository SubjectRepository { get; }

    public IIdentityUserRepository IdentityUserRepository { get; }

    public IStudentRepository StudentRepository { get; }

    public IStudentAttendanceRepository StudentAttendanceRepository { get; }
    
    public IStudentHomeworkRepository StudentHomeworkRepository { get; }

    public IPerformanceRepository PerformanceRepository { get; }

    public IGradeWeightRepository GradeWeightRepository { get; }

    public ICourseRepository CourseRepository { get; }
    
    public IHomeworkRepository HomeworkRepository { get; }
    
    public ICourseBookEntryRepository CourseBookEntryRepository { get; }
    
    public ICourseScheduleEntryRepository CourseScheduleEntryRepository { get; }
    
    public UnitOfWork(TimeToTeachContext timeToTeachContext,
        IIdentityUserRepository identityUserRepository,
        ITeacherRepository teacherRepository,
        IGradeRepository gradeRepository,
        ISubjectRepository subjectRepository,
        IClassRepository classRepository,
        IStudentRepository studentRepository,
        IGradeWeightRepository gradeWeightRepository,
        IPerformanceRepository performanceRepository,
        ICourseRepository courseRepository,
        IHomeworkRepository homeworkRepository,
        ICourseBookEntryRepository courseBookEntryRepository,
        ICourseScheduleEntryRepository courseScheduleEntryRepository,
        ICourseScheduleRepository courseScheduleRepository,
        IStudentAttendanceRepository studentAttendanceRepository,
        IStudentHomeworkRepository studentHomeworkRepository)
    {
        this.timeToTeachContext = timeToTeachContext;
        this.CourseScheduleRepository = courseScheduleRepository;
        this.HomeworkRepository = homeworkRepository;
        this.TeacherRepository = teacherRepository;
        this.IdentityUserRepository = identityUserRepository;
        this.GradeRepository = gradeRepository;
        this.SubjectRepository = subjectRepository;
        this.ClassRepository = classRepository;
        this.StudentRepository = studentRepository;
        this.GradeWeightRepository = gradeWeightRepository;
        this.PerformanceRepository = performanceRepository;
        this.CourseRepository = courseRepository;
        this.CourseBookEntryRepository = courseBookEntryRepository;
        this.CourseScheduleEntryRepository = courseScheduleEntryRepository;
        this.StudentAttendanceRepository = studentAttendanceRepository;
        this.StudentHomeworkRepository = studentHomeworkRepository;
    }

    public async Task<int> SaveChangesAsync()
    {
        return await this.timeToTeachContext.SaveChangesAsync();
    }

    public async Task<IDbContextTransaction> BeginTransactionAsync()
    {
        return await this.timeToTeachContext.Database.BeginTransactionAsync();
    }

    public void Dispose()
    {
        this.timeToTeachContext.Dispose();
    }
}
