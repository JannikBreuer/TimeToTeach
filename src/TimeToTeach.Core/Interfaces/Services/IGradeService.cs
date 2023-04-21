using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Services;

namespace TimeToTeach.Core.Interfaces.Services;

public interface IGradeService
{
    Task<Result<IList<Grade>>> CreateGradesAsync(CreateGrades request);

    Task<Result<Grade>> CreateGradeAsync(CreateGrade createGradeRequest);

    Task<IList<Grade>> GetFromSubjectClassAndGradeTypeAsync(Guid subjectId, Guid classId, GradeType gradeType, Guid teacherId);

    Task DeleteGradeAsync(Guid gradeId, Guid teacherId);

    Task<Result<Grade>> UpdateGradeAsync(Guid gradeId, Guid teacherId, float gradeNumber);
}
