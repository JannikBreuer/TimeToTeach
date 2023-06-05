using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Services;

public class CourseGradeEntryService : ICourseGradeEntryService
{
    private readonly IUnitOfWork unitOfWork;

    public CourseGradeEntryService(IUnitOfWork unitOfWork)
    {
        this.unitOfWork = unitOfWork;
    }

    public async Task<Result<CourseGradeEntry>> CreateAsync(Guid classId, Guid subjectId, Guid teacherId, string displayName, GradeType type)
    {
        var existingSubject = await this.unitOfWork.SubjectRepository.FindAsync(x => x.Id == subjectId && x.TeacherId == teacherId, true);

        if (existingSubject == null)
        {
            return new Result<CourseGradeEntry>(ResultStatus.Invalid,
                $"A subject with the id '{subjectId}' doesn't exist.");
        }

        var existingClass = await this.unitOfWork.ClassRepository.FindAsync(x => x.Id == classId && x.TeacherId == teacherId, true);
        
        if (existingClass == null)
        {
            return new Result<CourseGradeEntry>(ResultStatus.Invalid,
                $"A class with the id '{classId}' doesn't exist.");
        }
        
        // Todo: Check if displayName should be unique per course
        
        var newCourseGradeEntry = await this.unitOfWork.CourseGradeEntryRepository.AddAsync(new CourseGradeEntry
        {
            ClassId = classId,
            SubjectId = subjectId,
            DisplayName = displayName,
            TeacherId = teacherId,
            Type = type
        });

        await this.unitOfWork.SaveChangesAsync();

        return new Result<CourseGradeEntry>(newCourseGradeEntry);
    }

    public async Task<IList<CourseGradeEntry>> GetListWithGradesByType(Guid classId, Guid subjectId, Guid teacherId, GradeType type)
    {
        return await this.unitOfWork.CourseGradeEntryRepository
            .FindMultipleIncludeGradesAsync(x => x.TeacherId == teacherId && x.ClassId == classId && x.SubjectId == subjectId && x.Type == type, asNoTracking: true);
    }
}