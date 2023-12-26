using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Grade;

namespace TimeToTeach.Core.Services;

public class CourseGradeEntryService : ICourseGradeEntryService
{
    private readonly IUnitOfWork unitOfWork;

    public CourseGradeEntryService(IUnitOfWork unitOfWork)
    {
        this.unitOfWork = unitOfWork;
    }
    
    public async Task<Result<List<CalculatedGradeModel>>> GetAverageGradesFromStudentsAsync(int teacherId, int courseId, GradeType gradeType, DateOnly from, DateOnly to)
    {
        var grades  = await this.unitOfWork.CourseGradeEntryRepository.GetGradesWithType(teacherId, gradeType, courseId, from, to, true);
        
        var gradesTest = grades.GroupBy(x => x.StudentId).ToList();

        return new Result<List<CalculatedGradeModel>>(gradesTest
            .Select(g => new CalculatedGradeModel(g.Key,  (int)Math.Round(g.Average(x => x.GradePoints)))).ToList());
    }

    public async Task<Result<List<GradeSummary>>> GetGradeSummaries(int teacherId, int courseId, DateOnly from, DateOnly to)
    {
        var course = await this.unitOfWork.CourseRepository.FindIncludeClassAndGradeWeightsAsync(x => x.Id == courseId, true);

        if (course == null)
        {
            return new Result<List<GradeSummary>>(ResultStatus.Invalid, $"Couldn't find the course with the id '{courseId}'.");
        }
        
        var oralGradeWeight = course.Class.GradeWeights.Single(x => x.Type == GradeType.Oral);

        var writtenGradeWeight = course.Class.GradeWeights.Single(x => x.Type == GradeType.Written);
        
        var averageDeliveryWeight = course.Class.GradeWeights.Single(x => x.Type == GradeType.Delivery);

        var oralAverageGrades = await this.GetAverageGradesFromStudentsAsync(teacherId, courseId, GradeType.Oral, from, to);

        var writtenAverageGrades = await this.GetAverageGradesFromStudentsAsync(teacherId, courseId, GradeType.Written, from, to);

        var deliveryAverageGrades = await this.GetAverageGradesFromStudentsAsync(teacherId, courseId, GradeType.Delivery, from, to);
        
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
            
            var endGrade = CalculateEndGrade(averageOralGrade?.GradePoints, averageWrittenGrade?.GradePoints, averageDeliveryGrade?.GradePoints, averageDeliveryWeight.Percent, oralGradeWeight.Percent, writtenGradeWeight.Percent);
            
            gradeSummaries.Add(new GradeSummary(studentId, averageOralGrade?.GradePoints, averageWrittenGrade?.GradePoints, averageDeliveryGrade?.GradePoints, endGrade));
        }

        return new Result<List<GradeSummary>>(gradeSummaries);
    }

    public async Task<Result<CourseGradeEntry>> CreateAsync(int courseId, int teacherId, string displayName, GradeType type, DateOnly createdAt)
    {
        var existingCourse = await this.unitOfWork.CourseRepository.FindAsync(x => x.Id == courseId && x.TeacherId == teacherId, true);
        
        if (existingCourse == null)
        {
            return new Result<CourseGradeEntry>(ResultStatus.Invalid,
                $"A course with the id '{courseId}' doesn't exist.");
        }
        
        var newCourseGradeEntry = await this.unitOfWork.CourseGradeEntryRepository.AddAsync(new CourseGradeEntry
        {
            CourseId = courseId,
            DisplayName = displayName,
            Type = type,
            CreatedAtFilterDate = createdAt
        });

        await this.unitOfWork.SaveChangesAsync();

        return new Result<CourseGradeEntry>(newCourseGradeEntry);
    }

    public async Task DeleteAsync(int teacherId, int courseGradeEntryId)
    {
        await this.unitOfWork.CourseGradeEntryRepository.DeleteWhereAsync(x => x.Id == courseGradeEntryId && x.Course.TeacherId == teacherId);
    }

    public async Task<Result<CourseGradeEntry>> UpdateAsync(int teacherId, UpdateCourseGradeEntryModel request)
    {
        var existingCourseGradeEntry = await this.unitOfWork.CourseGradeEntryRepository.FindIncludeGradesAndCourseAsync(x => x.Id == request.CourseGradeEntryId && x.Course.TeacherId == teacherId, false);

        if (existingCourseGradeEntry == null)
        {
            return new Result<CourseGradeEntry>(ResultStatus.NotFound, $"Couldn't find a course grade entry with the id '{request.CourseGradeEntryId}'.");
        }

        existingCourseGradeEntry.CreatedAtFilterDate = request.CreatedAtFilterDate;
        existingCourseGradeEntry.DisplayName = request.DisplayName;

        await this.unitOfWork.SaveChangesAsync();

        return new Result<CourseGradeEntry>(existingCourseGradeEntry);
    }

    public async Task<IList<CourseGradeEntry>> GetListWithGradesByTypeAsync(int courseId, int teacherId, GradeType type)
    {
        var fromFilter = DateOnly.FromDateTime(DateTime.UtcNow.AddMonths(-12));

        var currentDate = DateOnly.FromDateTime(DateTime.UtcNow);
        
        return await this.unitOfWork.CourseGradeEntryRepository
            .FindMultipleIncludeGradesAsync(x =>
                x.Course.TeacherId == teacherId && x.Type == type && x.CourseId == courseId && x.CreatedAtFilterDate >= fromFilter && x.CreatedAtFilterDate <= currentDate, true);

    }
    
    private static int? CalculateEndGrade(int? avgOralGrade, int? avgWrittenGrade, int? avgDeliveryGrade, double deliveryGradeWeightPercent, double oralGradeWeightPercent, double writtenGradeWeightPercent)
    {
        double totalWeight = 0;

        if (avgOralGrade > 0) totalWeight += oralGradeWeightPercent;
        if (avgWrittenGrade > 0) totalWeight += writtenGradeWeightPercent;
        if (avgDeliveryGrade > 0) totalWeight += deliveryGradeWeightPercent;

        var oralGradeWithWeight = avgOralGrade == null ? 0 : (avgOralGrade.Value * oralGradeWeightPercent) / totalWeight;
        
        var writtenGradeWithWeight = avgWrittenGrade == null ? 0 : (avgWrittenGrade.Value * writtenGradeWeightPercent) / totalWeight;

        var deliveryGradeWithWeight = avgDeliveryGrade == null ? 0 : (avgDeliveryGrade.Value * deliveryGradeWeightPercent) / totalWeight;
        
        return (int) Math.Round(oralGradeWithWeight + writtenGradeWithWeight + deliveryGradeWithWeight);
    }
}