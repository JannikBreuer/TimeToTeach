using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Services;

namespace TimeToTeach.Core.Interfaces.Services;

public interface IGradeService
{
    Task<Result<IList<Grade>>> CreateGradesAsync(CreateGrades request);

    Task<Result<GradeModel>> CreateOrUpdateGradeAsync(CreateOrUpdateGrade request);

    Task<IList<GradeModel>> GetFromSubjectClassAndGradeTypeAsync(Guid subjectId, Guid classId, GradeType gradeType, Guid teacherId);

    Task DeleteGradeAsync(Guid gradeId, Guid teacherId);
}
