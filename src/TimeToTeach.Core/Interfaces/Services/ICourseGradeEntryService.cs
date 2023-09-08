using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ICourseGradeEntryService
{
    Task<Result<CourseGradeEntry>> CreateAsync(Guid courseId, Guid teacherId, string displayName, GradeType type, DateOnly createdAt);

    Task<IList<CourseGradeEntry>> GetListWithGradesByTypeAsync(Guid courseId, Guid teacherId, GradeType type);
    
    Task<Result<List<CalculatedGradeModel>>> GetAverageGradesFromStudentsAsync(Guid teacherId, Guid courseId, GradeType gradeType, DateOnly from, DateOnly to);

    Task<Result<List<GradeSummary>>> GetGradeSummaries(Guid teacherId, Guid courseId, DateOnly from, DateOnly to);

    Task DeleteAsync(Guid teacherId, Guid courseGradeEntryId);

    Task<Result<CourseGradeEntry>> UpdateAsync(Guid teacherId, UpdateCourseGradeEntryModel request);
}