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
    
    public async Task<Result<List<AverageGradeModel>>> GetAverageGradesFromStudentsAsync(Guid teacherId, Guid subjectId, Guid classId, GradeType gradeType, DateOnly from, DateOnly to)
    {
        var grades  = await this.unitOfWork.CourseGradeEntryRepository.GetGradesWithType(teacherId, gradeType, subjectId, classId,  from, to, true);
        
        var gradesTest = grades.GroupBy(x => x.StudentId).ToList();

        return new Result<List<AverageGradeModel>>(gradesTest.Select(g => new AverageGradeModel
        {
            StudentId = g.Key,
            AverageGradePoints = Convert.ToInt32(double.Round(g.Average(x => x.GradePoints)))
        }).ToList());
    }

    public async Task<Result> GetEndGradesFromStudents(Guid teacherId, Guid subjectId, Guid classId, DateOnly from, DateOnly to)
    {
        var currentClass = await this.unitOfWork.ClassRepository.FindIncludeGradeWeights(x => x.Id == classId && x.TeacherId == teacherId, true);

        var oralAverageGrades = await this.GetAverageGradesFromStudentsAsync(teacherId, subjectId, classId, GradeType.Oral, from, to);

        var writtenAverageGrades = await this.GetAverageGradesFromStudentsAsync(teacherId, subjectId, classId, GradeType.Written, from, to);

        
        return null;
    }

    public async Task<Result<CourseGradeEntry>> CreateAsync(Guid classId, Guid subjectId, Guid teacherId, string displayName, GradeType type, DateOnly createdAt)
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
            Type = type,
            CreateAtFilterDate = createdAt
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