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
    
    public async Task<Result<List<CalculatedGradeModel>>> GetAverageGradesFromStudentsAsync(Guid teacherId, Guid subjectId, Guid classId, GradeType gradeType, DateOnly from, DateOnly to)
    {
        var grades  = await this.unitOfWork.CourseGradeEntryRepository.GetGradesWithType(teacherId, gradeType, subjectId, classId,  from, to, true);
        
        var gradesTest = grades.GroupBy(x => x.StudentId).ToList();

        return new Result<List<CalculatedGradeModel>>(gradesTest
            .Select(g => new CalculatedGradeModel(g.Key,  (int)Math.Round(g.Average(x => x.GradePoints)))).ToList());
    }

    public async Task<Result<List<CalculatedGradeModel>>> GetGradeSummaries(Guid teacherId, Guid subjectId, Guid classId, DateOnly from, DateOnly to)
    {
        var currentClass = await this.unitOfWork.ClassRepository.FindIncludeGradeWeights(x => x.Id == classId && x.TeacherId == teacherId, true);

        if (currentClass == null)
        {
            return new Result<List<CalculatedGradeModel>>(ResultStatus.Invalid, $"Couldn't find the class with the id '{classId}'.");
        }
        
        var oralGradeWeight = currentClass.GradeWeights.Single(x => x.Type == GradeWeightType.Oral);
        
        var oralAverageGrades = await this.GetAverageGradesFromStudentsAsync(teacherId, subjectId, classId, GradeType.Oral, from, to);

        var writtenAverageGrades = await this.GetAverageGradesFromStudentsAsync(teacherId, subjectId, classId, GradeType.Written, from, to);

        var deliveryAverageGrades = await this.GetAverageGradesFromStudentsAsync(teacherId, subjectId, classId, GradeType.Delivery, from, to);
        
        if (!oralAverageGrades.IsSuccess)
        {
            return new Result<List<CalculatedGradeModel>>(oralAverageGrades.Status, oralAverageGrades.ErrorMessage!);
        }
        
        if (!writtenAverageGrades.IsSuccess)
        {
            return new Result<List<CalculatedGradeModel>>(writtenAverageGrades.Status, writtenAverageGrades.ErrorMessage!);
        }

        IList<CalculatedGradeModel> calculatedOralAverageGrades = oralAverageGrades.Value == null ? Array.Empty<CalculatedGradeModel>() : oralAverageGrades.Value
            .Select(x => x with { GradePoints =(int)Math.Round(x.GradePoints * oralGradeWeight.Percent) })
            .ToList();
        
        
        IList<CalculatedGradeModel> calculatedWrittenAverageGrades = writtenAverageGrades.Value == null ? Array.Empty<CalculatedGradeModel>() : writtenAverageGrades.Value
            .Select(x => x with { GradePoints = (int)Math.Round(x.GradePoints * oralGradeWeight.Percent) })
            .ToList();

        var allStudentIds = calculatedOralAverageGrades
            .Select(x => x.StudentId).Union(calculatedWrittenAverageGrades.Select(x => x.StudentId)).ToList();

        var endGrades = new List<CalculatedGradeModel>();
        
        foreach (var studentId in allStudentIds)
        {
            var calculatedOralAverageGrade = calculatedOralAverageGrades.SingleOrDefault(x => x.StudentId == studentId);
            var calculatedWrittenAverageGrade = calculatedWrittenAverageGrades.SingleOrDefault(x => x.StudentId == studentId);


            if (calculatedOralAverageGrade == null && calculatedWrittenAverageGrade != null)
            {
                endGrades.Add(new CalculatedGradeModel(studentId, writtenAverageGrades.Value!.Single(x => x.StudentId == studentId).GradePoints));
            }
            else if (calculatedWrittenAverageGrade == null && calculatedOralAverageGrade != null)
            {
                endGrades.Add(new CalculatedGradeModel(studentId, oralAverageGrades.Value!.Single(x => x.StudentId == studentId).GradePoints));
            }
            else if(calculatedOralAverageGrade != null && calculatedWrittenAverageGrade != null)
            {
                endGrades.Add(new CalculatedGradeModel(studentId, calculatedWrittenAverageGrade.GradePoints + calculatedOralAverageGrade.GradePoints));
            }
        }

        return new Result<List<CalculatedGradeModel>>(endGrades);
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
            Type = type,
            CreateAtFilterDate = createdAt
        });

        await this.unitOfWork.SaveChangesAsync();

        return new Result<CourseGradeEntry>(newCourseGradeEntry);
    }

    public async Task<IList<CourseGradeEntry>> GetListWithGradesByType(Guid classId, Guid subjectId, Guid teacherId, GradeType type)
    {
        var fromFilter = DateOnly.FromDateTime(DateTime.UtcNow.AddMonths(-12));

        var currentDate = DateOnly.FromDateTime(DateTime.UtcNow);
        
        return await this.unitOfWork.CourseGradeEntryRepository
            .FindMultipleIncludeGradesAsync(x =>
                x.Class.TeacherId == teacherId && x.Type == type && x.SubjectId == subjectId && x.ClassId == classId && x.CreateAtFilterDate >= fromFilter && x.CreateAtFilterDate <= currentDate, true);

    }


    private int? CalculateEndGrade(CalculatedGradeModel? avgOralGrade, CalculatedGradeModel? avgWrittenGrade)
    {
        
    }
}