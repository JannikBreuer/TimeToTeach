using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ICourseService
{
    Task<Result<Course>> GetCourseByClassAndSubjectAsync(int classId, int subjectId);

    Task<Result<List<Course>>> CreateCoursesForOneSubjectAsync(int subjectId, List<int> classIds, int teacherId);

    Task<Result<Course>> GetCourseAsync(int courseId, int teacherId);

    Task<List<Course>> GetCoursesAsync(int teacherId);

    Task<List<Course>> GetCoursesBySubjectAsync(int teacherId, string subjectName);
    
    Task<Result<Course>> CreateCourseAsync(int classId, int subjectId, int teacherId);
    
    Task DeleteCourseAsync(int teacherId, int courseId);

    Task DeleteCourseAsync(int teacherId, string className, string subjectName);
}
