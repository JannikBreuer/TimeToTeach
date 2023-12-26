using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Core.Interfaces;

public interface IUnitOfWork
{
    ICourseGradeEntryRepository CourseGradeEntryRepository { get; }
    IIdentityUserRepository IdentityUserRepository { get; }
    ITeacherRepository TeacherRepository { get; }
    IGradeRepository GradeRepository { get; }
    IClassRepository ClassRepository { get; }
    ISubjectRepository SubjectRepository { get; }
    IStudentRepository StudentRepository { get; }
    ICourseRepository CourseRepository { get; }
    ICourseBookEntryRepository CourseBookEntryRepository { get; }
    IHomeworkRepository HomeworkRepository { get; }
    ICourseScheduleEntryRepository CourseScheduleEntryRepository { get; }
    ICourseScheduleRepository CourseScheduleRepository { get; }
    
    Task<int> SaveChangesAsync();
}
