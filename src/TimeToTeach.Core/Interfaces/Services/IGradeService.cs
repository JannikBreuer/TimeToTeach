using TimeToTeach.Core.Models;
using TimeToTeach.Core.Services;

namespace TimeToTeach.Core.Interfaces.Services;

public interface IGradeService
{
    Task<Result<GradeModel>> CreateOrUpdateGradeAsync(CreateOrUpdateGrade request);

    Task<Result<List<AverageGradeModel>>> GetAverageGradesFromStudents(Guid subjectId, Guid classId, GradeType gradeType);
    
    Task DeleteGradeAsync(Guid gradeId, Guid teacherId);
}
