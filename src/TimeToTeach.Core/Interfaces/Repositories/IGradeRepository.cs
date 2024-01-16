using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface IGradeRepository : IBaseRepository<Grade>
{
    Task<List<Grade>> GetGradesByTypeAndStudentAsync(GradeType gradeType, int courseId, int studentId, DateOnly from, DateOnly to);
}
