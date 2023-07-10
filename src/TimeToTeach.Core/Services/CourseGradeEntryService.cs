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

    public async Task<Result<List<GradeSummary>>> GetGradeSummaries(Guid teacherId, Guid subjectId, Guid classId, DateOnly from, DateOnly to)
    {
        var currentClass = await this.unitOfWork.ClassRepository.FindIncludeGradeWeights(x => x.Id == classId && x.TeacherId == teacherId, true);

        if (currentClass == null)
        {
            return new Result<List<GradeSummary>>(ResultStatus.Invalid, $"Couldn't find the class with the id '{classId}'.");
        }
        
        GradeWeight oralGradeWeight = currentClass.GradeWeights.Single(x => x.Type == GradeWeightType.Oral);

        GradeWeight writtenGradeWeight = currentClass.GradeWeights.Single(x => x.Type == GradeWeightType.Written);

        var oralAverageGrades = await this.GetAverageGradesFromStudentsAsync(teacherId, subjectId, classId, GradeType.Oral, from, to);

        var writtenAverageGrades = await this.GetAverageGradesFromStudentsAsync(teacherId, subjectId, classId, GradeType.Written, from, to);

        var deliveryAverageGrades = await this.GetAverageGradesFromStudentsAsync(teacherId, subjectId, classId, GradeType.Delivery, from, to);
        
        if (oralAverageGrades.Value == null)
        {
            return new Result<List<GradeSummary>>(oralAverageGrades.Status, oralAverageGrades.ErrorMessage!);
        }
        
        if (writtenAverageGrades.Value == null)
        {
            return new Result<List<GradeSummary>>(writtenAverageGrades.Status, writtenAverageGrades.ErrorMessage!);
        }

        if (deliveryAverageGrades.Value == null)
        {
            return new Result<List<GradeSummary>>(deliveryAverageGrades.Status, deliveryAverageGrades.ErrorMessage!);
        }

        var allStudentIds = oralAverageGrades.Value
            .Select(x => x.StudentId)
            .Union(writtenAverageGrades.Value.Select(x => x.StudentId))
            .Union(deliveryAverageGrades.Value.Select(x => x.StudentId)).ToList();

        var gradeSummaries = new List<GradeSummary>();
        
        foreach (var studentId in allStudentIds)
        {
            var averageOralGrade = oralAverageGrades.Value.SingleOrDefault(x => x.StudentId == studentId);
            var averageWrittenGrade = writtenAverageGrades.Value.SingleOrDefault(x => x.StudentId == studentId);
            var averageDeliveryGrade = deliveryAverageGrades.Value.SingleOrDefault(x => x.StudentId == studentId);
            
            int? endGrade = this.CalculateEndGrade(averageOralGrade?.GradePoints, averageWrittenGrade?.GradePoints, oralGradeWeight.Percent, writtenGradeWeight.Percent);
            
            gradeSummaries.Add(new GradeSummary(studentId, averageOralGrade?.GradePoints, averageWrittenGrade?.GradePoints, averageDeliveryGrade?.GradePoints, endGrade));
        }

        return new Result<List<GradeSummary>>(gradeSummaries);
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


    private int? CalculateEndGrade(int? avgOralGrade, int? avgWrittenGrade, double oralGradeWeightPercent, double writtenGradeWeightPercent)
    {
        if (avgOralGrade == null && avgWrittenGrade != null)
        {
            return avgWrittenGrade;
        }
        else if (avgWrittenGrade == null && avgOralGrade != null)
        {
            return avgOralGrade;
        }
        else if (avgOralGrade is not null && avgWrittenGrade is not null)
        {
            var oralGradeWithWeight = avgOralGrade.Value * oralGradeWeightPercent;
            
            var writtenGradeWithWeight = avgWrittenGrade.Value * writtenGradeWeightPercent;

            return (int) Math.Round(oralGradeWithWeight + writtenGradeWithWeight);
        }
        else
        {
            return null;
        }
    }
}