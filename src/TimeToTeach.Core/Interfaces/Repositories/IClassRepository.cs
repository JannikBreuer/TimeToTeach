using System.Linq.Expressions;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface IClassRepository : IBaseRepository<Class>
{
    Task<Class> FindIncludeGradeWeights(Expression<Func<Class, bool>> expression, bool asNoTracking);
    
    Task<IList<Class>> FindMultipleIncludeGradeWeightsAsync(Expression<Func<Class, bool>> expression, bool asNoTracking);
    
    Task<Class> FindIncludeStudents(Expression<Func<Class, bool>> expression, bool asNoTracking);
    
    Task<Class> FindIncludeStudentsAndGradeWeightsAsync(Expression<Func<Class, bool>> expression, bool asNoTracking);

    Task<IList<Grade>> GetGradesWithTypeFromClassWithSubjectAsync(Guid classId, Guid subjectId, GradeType gradeType, Guid teacherId, bool asNoTracking);
}
