using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Grade;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ICourseGradeEntryService
{
    Task<Result<CourseGradeEntry>> CreateAsync(int courseId, int teacherId, string displayName, GradeType type, DateOnly createdAt);

    Task<IList<CourseGradeEntry>> GetListWithGradesByTypeAsync(int courseId, int teacherId, GradeType type);
    
    Task<Result<List<CalculatedGradeModel>>> GetAverageGradesFromStudentsAsync(int teacherId, int courseId, GradeType gradeType, DateOnly from, DateOnly to);

    Task<Result<List<GradeSummary>>> GetGradeSummaries(int teacherId, int courseId, DateOnly from, DateOnly to);

    Task DeleteAsync(int teacherId, int courseGradeEntryId);

    Task<Result<CourseGradeEntry>> UpdateAsync(int teacherId, UpdateCourseGradeEntryModel request);
}