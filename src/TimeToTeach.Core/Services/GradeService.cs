using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Services;

public class GradeService : IGradeService
{
    private readonly IUnitOfWork unitOfWork;

    public GradeService(IUnitOfWork unitOfWork)
    {
        this.unitOfWork = unitOfWork;
    }

    public async Task<Result<List<AverageGradeModel>>> GetAverageGradesFromStudents(Guid subjectId, Guid classId, GradeType gradeType)
    {
        // Todo: Maybe add check if user has rights to get the end grade for the subject and class
        
        // Todo: Currently we are just returning all grades and the average grades from all grades --> In the future it makes sense to filter the grades
        // by a specific date range (for example: Half year or so)
        var grades  = await this.unitOfWork.GradeRepository.GetGradesWithTypeFromClassAndSubjectAsync(gradeType, subjectId, classId, true);
        
        var gradesTest = grades.GroupBy(x => x.StudentId).ToList();

        return new Result<List<AverageGradeModel>>(gradesTest.Select(g => new AverageGradeModel
        {
            StudentId = g.Key,
            AverageGradePoints = Convert.ToInt32(double.Round(g.Average(x => x.GradePoints)))
        }).ToList());
    }

    public async Task<Result> GetEndGradesFromStudents(Guid subjectId, Guid classId)
    {
        // Todo: Add date filter
        
        // Get all average end grades and calculate them together
        return null;
    }

    public async Task<Result<GradeModel>> CreateOrUpdateGradeAsync(CreateOrUpdateGrade request)
    {
        var courseGradeEntry =
            await this.unitOfWork.CourseGradeEntryRepository.FindIncludeGradesAsync(x => x.Id == request.RelatedCourseGradeEntryId && x.TeacherId == request.TeacherId, false);

        if (courseGradeEntry == null)
        {
            return new Result<GradeModel>(ResultStatus.Invalid, $"Couldn't find the course grade entry with the id '{request.RelatedCourseGradeEntryId}'.");
        }
        
        var student = await this.unitOfWork.StudentRepository
            .FindAsync(x => x.TeacherId == request.TeacherId &&
                            x.Id == request.RelatedStudentId &&
                            x.Classes.Any(c => c.Id == courseGradeEntry.ClassId && c.Subjects.Any(s => s.Id == courseGradeEntry.SubjectId)), asNoTracking: true);

        if (student == null)
        {
            return new Result<GradeModel>(ResultStatus.Invalid, "Couldn't find the student with the respective class and subject where the new grade should be added.");
        }

        // Todo: Add unique index to database.
        var existingGrade = courseGradeEntry.Grades.FirstOrDefault(x => x.StudentId == request.RelatedStudentId);

        if (existingGrade != null)
        {
            existingGrade.GradePoints = request.GradePoints;
            existingGrade.Comment = request.Comment;

            await this.unitOfWork.SaveChangesAsync();

            return new Result<GradeModel>(new GradeModel
            {
                Id = existingGrade.Id,
                GradePoints = existingGrade.GradePoints,
                CreatedAt = existingGrade.CreatedAt, 
                RelatedStudentId = existingGrade.StudentId,
                Comment = existingGrade.Comment,
                RelatedCourseGradeEntryId = existingGrade.CourseGradeEntryId
            });
        }

        var newGrade = new Grade
        {
            CourseGradeEntry = courseGradeEntry,
            StudentId = request.RelatedStudentId,
            GradePoints = request.GradePoints,
            Id = Guid.NewGuid(),
            Comment = request.Comment
        };

        await this.unitOfWork.GradeRepository.AddAsync(newGrade);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<GradeModel>(new GradeModel
        {
            Id = newGrade.Id,
            GradePoints = newGrade.GradePoints,
            CreatedAt = newGrade.CreatedAt,
            RelatedStudentId = newGrade.StudentId,
            Comment = newGrade.Comment,
            RelatedCourseGradeEntryId = courseGradeEntry.Id
        });
    }

    public async Task DeleteGradeAsync(Guid gradeId, Guid teacherId)
    {
        await this.unitOfWork.GradeRepository.DeleteAsync(x => x.Id == gradeId && x.Student.TeacherId == teacherId);

        await this.unitOfWork.SaveChangesAsync();
    }
}
