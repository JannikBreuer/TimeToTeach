using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Grade;

namespace TimeToTeach.Core.Services;

public class PerformanceService : IPerformanceService
{
    private readonly IUnitOfWork unitOfWork;

    public PerformanceService(IUnitOfWork unitOfWork)
    {
        this.unitOfWork = unitOfWork;
    }

    /// <summary>
    /// Gets a grade summary containing all average grades + end grade for a all students in the course.
    /// </summary>
    /// <returns>Returns grade summaries for all students in the course</returns>
    public async Task<Result<List<GradeSummary>>> GetGradeSummaries(int teacherId, int courseId, DateOnly from, DateOnly to)
    {
        var course = await this.unitOfWork.CourseRepository.FindIncludeClassAndGradeWeightsAsync(x => x.Id == courseId, true);

        if (course == null || course.TeacherId != teacherId)
        {
            return new Result<List<GradeSummary>>(ResultStatus.Invalid, "Couldn't find the course.");
        }

        var oralAverageGradesResult = await this.GetAverageGradesFromStudentsAsync(teacherId, courseId, GradeType.Oral, from, to);

        var writtenAverageGradesResult = await this.GetAverageGradesFromStudentsAsync(teacherId, courseId, GradeType.Written, from, to);

        var deliveryAverageGradesResult = await this.GetAverageGradesFromStudentsAsync(teacherId, courseId, GradeType.Delivery, from, to);
        
        if (oralAverageGradesResult.Value == null)
        {
            return new Result<List<GradeSummary>>(oralAverageGradesResult.Status, oralAverageGradesResult.ErrorMessage!);
        }
        
        if (writtenAverageGradesResult.Value == null)
        {
            return new Result<List<GradeSummary>>(writtenAverageGradesResult.Status, writtenAverageGradesResult.ErrorMessage!);
        }

        if (deliveryAverageGradesResult.Value == null)
        {
            return new Result<List<GradeSummary>>(deliveryAverageGradesResult.Status, deliveryAverageGradesResult.ErrorMessage!);
        }

        var allStudentIds = oralAverageGradesResult.Value
            .Select(x => x.StudentId)
            .Union(writtenAverageGradesResult.Value.Select(x => x.StudentId))
            .Union(deliveryAverageGradesResult.Value.Select(x => x.StudentId)).ToList();

        var gradeSummaries = new List<GradeSummary>();
        
        foreach (var studentId in allStudentIds)
        {
            var averageOralGrade = oralAverageGradesResult.Value.SingleOrDefault(x => x.StudentId == studentId);
            var averageWrittenGrade = writtenAverageGradesResult.Value.SingleOrDefault(x => x.StudentId == studentId);
            var averageDeliveryGrade = deliveryAverageGradesResult.Value.SingleOrDefault(x => x.StudentId == studentId);
            
            var endGrade = CalculateEndGrade(averageOralGrade?.GradePoints, averageWrittenGrade?.GradePoints, averageDeliveryGrade?.GradePoints, GetGradeWeightFromCourse(course, GradeType.Delivery).Percent, GetGradeWeightFromCourse(course, GradeType.Oral).Percent, GetGradeWeightFromCourse(course, GradeType.Written).Percent);
            
            gradeSummaries.Add(new GradeSummary(studentId, averageOralGrade?.GradePoints, averageWrittenGrade?.GradePoints, averageDeliveryGrade?.GradePoints, endGrade));
        }

        return new Result<List<GradeSummary>>(gradeSummaries);
    }

    /// <summary>
    /// Gets a grade summary containing all average grades + end grade for a single student in the course.
    /// </summary>
    /// <returns>Returns grade summary for a single student in the course</returns>
    public async Task<Result<GradeSummary>> GetGradeSummaryForStudent(int teacherId, int studentId, int courseId, DateOnly from, DateOnly to)
    {
        var course = await this.unitOfWork.CourseRepository.FindIncludeClassAndGradeWeightsAsync(x => x.Id == courseId, true);

        if (course == null || course.TeacherId != teacherId)
        {
            return new Result<GradeSummary>(ResultStatus.Invalid, "Couldn't find the course.");
        }
        
        var averageOralGradePoints = await this.GetAverageGradeFromStudentAsync(teacherId, courseId, GradeType.Oral, from, to);

        var averageWrittenGradePoints = await this.GetAverageGradeFromStudentAsync(teacherId, courseId, GradeType.Written, from, to);

        var averageDeliveryGradePoints = await this.GetAverageGradeFromStudentAsync(teacherId, courseId, GradeType.Delivery, from, to);

        var endGrade = CalculateEndGrade(averageOralGradePoints, averageWrittenGradePoints, averageDeliveryGradePoints, GetGradeWeightFromCourse(course, GradeType.Delivery).Percent, GetGradeWeightFromCourse(course, GradeType.Oral).Percent, GetGradeWeightFromCourse(course, GradeType.Written).Percent);

        return new Result<GradeSummary>(new GradeSummary(studentId, averageOralGradePoints, averageWrittenGradePoints, averageDeliveryGradePoints, endGrade));
    }

    public async Task<Result<Performance>> CreateAsync(int courseId, int teacherId, string displayName, GradeType type, DateOnly createdAt)
    {
        var existingCourse = await this.unitOfWork.CourseRepository.FindAsync(x => x.Id == courseId, true);
        
        if (existingCourse == null || existingCourse.TeacherId != teacherId)
        {
            return new Result<Performance>(ResultStatus.Invalid,
                $"A course with the id '{courseId}' doesn't exist.");
        }
        
        var newPerformance = await this.unitOfWork.PerformanceRepository.AddAsync(new Performance
        {
            CourseId = courseId,
            DisplayName = displayName,
            Type = type,
            CreatedAtFilterDate = createdAt
        });

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Performance>(newPerformance);
    }

    public async Task DeleteAsync(int teacherId, int performanceId)
        => await this.unitOfWork.PerformanceRepository.DeleteWhereAsync(x => x.Id == performanceId && x.Course.TeacherId == teacherId);

    public async Task<Result<Performance>> UpdateAsync(int teacherId, UpdatePerformanceEntry request)
    {
        var existingPerformanceEntry = await this.unitOfWork.PerformanceRepository.FindIncludeGradesAndCourseAsync(x => x.Id == request.PerformanceId && x.Course.TeacherId == teacherId, false);

        if (existingPerformanceEntry == null)
        {
            return new Result<Performance>(ResultStatus.NotFound, $"Couldn't find a course grade entry with the id '{request.PerformanceId}'.");
        }

        existingPerformanceEntry.CreatedAtFilterDate = request.CreatedAtFilterDate;
        existingPerformanceEntry.DisplayName = request.DisplayName;

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Performance>(existingPerformanceEntry);
    }

    public async Task<IList<Performance>> GetListWithGradesByTypeAsync(int courseId, int teacherId, DateOnly from, DateOnly to, GradeType type)
    {
        return await this.unitOfWork.PerformanceRepository
            .FindMultipleIncludeGradesAsync(x =>
                x.Course.TeacherId == teacherId && x.Type == type && x.CourseId == courseId && x.CreatedAtFilterDate >= from && x.CreatedAtFilterDate <= to, true);
    }
    
    public async Task<IList<Performance>> GetListWithGradesByTypeAndStudentAsync(int courseId, int studentId, int teacherId, DateOnly from, DateOnly to, GradeType type)
    {
        // We select only the grades that belongs to the student.(Not sure, if there is a better way to do it. Maybe filter it in the database.)
        return (await this.unitOfWork.PerformanceRepository
                .FindMultipleIncludeGradesAsync(x =>
                    x.Course.TeacherId == teacherId && x.Type == type && x.CourseId == courseId &&
                    x.Grades.Any(g => g.StudentId == studentId) && x.CreatedAtFilterDate >= from &&
                    x.CreatedAtFilterDate <= to, true)
            ).Select(x => new Performance
            {
                Type = type,
                CourseId = x.CourseId,
                CreatedAtFilterDate = x.CreatedAtFilterDate,
                DisplayName = x.DisplayName,
                Grades = x.Grades.Where(g => g.StudentId == studentId).ToList()
            }).ToList();
    }
    
    public async Task<Result<List<CalculatedGradeModel>>> GetAverageGradesFromStudentsAsync(int teacherId, int courseId, GradeType gradeType, DateOnly from, DateOnly to)
    {
        var grades  = await this.unitOfWork.PerformanceRepository.GetGradesByType(teacherId, gradeType, courseId, from, to, true);
        
        var groupGrades = grades.GroupBy(x => x.StudentId).ToList();

        return new Result<List<CalculatedGradeModel>>(groupGrades
            .Select(g => new CalculatedGradeModel(g.Key,  (int)Math.Round(g.Average(x => x.GradePoints)))).ToList());
    }
    
    // We have to use the grade repository to query grades for a student but it should be still part of the performance service since it has mayne performance logic in it (GradeType etc...)
    private async Task<int?> GetAverageGradeFromStudentAsync(int courseId, int studentId, GradeType gradeType, DateOnly from, DateOnly to)
    {
        var grades = await this.unitOfWork.GradeRepository.GetGradesByTypeAndStudentAsync(gradeType, courseId, studentId, from, to);

        if (grades.Count == 0)
        {
            return null;
        }
        
        return (int)Math.Round(grades.Select(x => x.GradePoints).Average());
    }

    private static GradeWeight GetGradeWeightFromCourse(Course course, GradeType gradeType)
        => course.Class.GradeWeights.Single(x => x.Type == gradeType);
    
    private static int? CalculateEndGrade(int? avgOralGrade, int? avgWrittenGrade, int? avgDeliveryGrade, double deliveryGradeWeightPercent, double oralGradeWeightPercent, double writtenGradeWeightPercent)
    {
        double totalWeight = 0;

        if (avgOralGrade > 0) totalWeight += oralGradeWeightPercent;
        if (avgWrittenGrade > 0) totalWeight += writtenGradeWeightPercent;
        if (avgDeliveryGrade > 0) totalWeight += deliveryGradeWeightPercent;

        var oralGradeWithWeight = avgOralGrade == null ? 0 : CalculateAverageGrade(avgOralGrade.Value, oralGradeWeightPercent, totalWeight);

        var writtenGradeWithWeight = avgWrittenGrade == null ? 0 : CalculateAverageGrade(avgWrittenGrade.Value, writtenGradeWeightPercent, totalWeight);

        var deliveryGradeWithWeight = avgDeliveryGrade == null ? 0 : CalculateAverageGrade(avgDeliveryGrade.Value, deliveryGradeWeightPercent, totalWeight);
        
        return (int) Math.Round(oralGradeWithWeight + writtenGradeWithWeight + deliveryGradeWithWeight);
    }

    private static double CalculateAverageGrade(int avgGrade, double gradeWeightPercent, double totalWeight)
        => avgGrade * gradeWeightPercent / totalWeight;
}