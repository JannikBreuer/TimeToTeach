using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ICourseGradeEntryService
{
    Task<Result<CourseGradeEntry>> CreateAsync(Guid classId, Guid subjectId, Guid teacherId, string displayName, GradeType type, DateOnly createdAt);

    Task<IList<CourseGradeEntry>> GetListWithGradesByType(Guid classId, Guid subjectId, Guid teacherId, GradeType type, DateOnly from, DateOnly to);
    
    Task<Result<List<CalculatedGradeModel>>> GetAverageGradesFromStudentsAsync(Guid teacherId, Guid subjectId, Guid classId, GradeType gradeType, DateOnly from, DateOnly to);

    Task<Result<List<CalculatedGradeModel>>> GetEndGradesFromStudents(Guid teacherId, Guid subjectId, Guid classId, DateOnly from, DateOnly to);
}