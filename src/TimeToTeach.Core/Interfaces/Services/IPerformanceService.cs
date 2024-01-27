using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Grade;

namespace TimeToTeach.Core.Interfaces.Services;

public interface IPerformanceService
{
    Task<Result<Performance>> CreateAsync(int courseId, int teacherId, string displayName, GradeType type,
        DateOnly createdAt);

    Task<IList<Performance>> GetListWithGradesByTypeAsync(int courseId, int teacherId, DateOnly from, DateOnly to, GradeType type);

    Task<IList<Performance>> GetListWithGradesByTypeAndStudentAsync(int courseId, int studentId, int teacherId, DateOnly from, DateOnly to,
        GradeType type);

    Task<Result<List<CalculatedGradeModel>>> GetAverageGradesFromStudentsAsync(int teacherId, int courseId,
        GradeType gradeType, DateOnly from, DateOnly to);

    Task<Result<List<GradeSummary>>> GetGradeSummaries(int teacherId, int courseId, DateOnly from, DateOnly to);

    Task<Result<GradeSummary>> GetGradeSummaryForStudent(int teacherId, int studentId, int courseId, DateOnly from, DateOnly to);
    
    Task DeleteAsync(int teacherId, int performanceId);

    Task<Result<Performance>> UpdateAsync(int teacherId, UpdatePerformanceEntry request);
}