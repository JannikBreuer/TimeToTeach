using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Interfaces.Services;

public interface ICourseGradeEntryService
{
    Task<Result<CourseGradeEntry>> CreateAsync(Guid classId, Guid subjectId, Guid teacherId, string displayName);
}