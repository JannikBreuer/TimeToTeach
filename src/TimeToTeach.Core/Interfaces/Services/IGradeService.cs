using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Grade;
using TimeToTeach.Core.Services;

namespace TimeToTeach.Core.Interfaces.Services;

public interface IGradeService
{
    Task<Result<GradeModel>> CreateOrUpdateGradeAsync(CreateOrUpdateGrade request);
    
    Task DeleteGradeAsync(int gradeId, int teacherId);
}
