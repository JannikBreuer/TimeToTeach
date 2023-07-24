using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ICourseService
{
    Task<Result<Course>> GetCourseByClassAndSubjectAsync(Guid classId, Guid subjectId);

    Task<Result<Course>> GetCourseAsync(Guid courseId, Guid teacherId);

    Task<List<Course>> GetCoursesAsync(Guid teacherId);
    
    Task<Result<Course>> CreateCourseAsync(Guid classId, Guid subjectId, Guid teacherId);
    
    Task DeleteCourseAsync(Guid teacherId, Guid courseId);
}
