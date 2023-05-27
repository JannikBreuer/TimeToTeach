using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Services;

public class CourseGradeEntryService : ICourseGradeEntryService
{
    private readonly IUnitOfWork _unitOfWork;

    public CourseGradeEntryService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }
    
    public async Task<Result<CourseGradeEntry>> CreateAsync(Guid classId, Guid subjectId, Guid teacherId, string displayName)
    {
        var newCourseGradeEntry = await this._unitOfWork.CourseGradeEntryRepository.AddAsync(new CourseGradeEntry
        {
            ClassId = classId,
            SubjectId = subjectId,
            DisplayName = displayName,
            TeacherId = teacherId
        });

        return new Result<CourseGradeEntry>(newCourseGradeEntry);
    }
}