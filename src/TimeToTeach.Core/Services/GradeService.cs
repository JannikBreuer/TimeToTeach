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

    public async Task<IList<GradeModel>> GetFromSubjectClassAndGradeTypeAsync(Guid subjectId, Guid classId, GradeType gradeType, Guid teacherId)
    {
        // We are just returning a empty list if the class with the subject and class doesn't exist.

        // A other solution would be the following: First get class by classId and subject id --> Include all grades --> Filter grades. That would bring the following disadvantage:
        // We would have to include all grades from a class.
        return (await this.unitOfWork.GradeRepository.GetGradesWithTypeFromClassAndSubjectAsync(classId, subjectId, gradeType, teacherId, true)).Select(g => new GradeModel
        {
            Id = g.Id,
            GradePoints = g.GradePoints,
            CreatedAt = g.CreatedAt,
            Type = g.Type,
            RelatedStudentId = g.StudentId,
            Comment = g.Comment
        }).ToList();
    }

    // public async Task<Result> GetAverageGradesFromStudents(Guid subjectId, Guid classId, GradeType gradeType)
    // {
    //        this.unitOfWork.GradeRepository.GetGradesWithTypeFromClassAndSubjectAsync()
    // }

    public async Task<Result<GradeModel>> CreateOrUpdateGradeAsync(CreateOrUpdateGrade request)
    {
        var courseGradeEntry =
            await this.unitOfWork.CourseGradeEntryRepository.FindAsync(x => x.Id == request.RelatedCourseGradeEntryId && x.TeacherId == request.TeacherId, false);

        if (courseGradeEntry == null)
        {
            return new Result<GradeModel>(ResultStatus.Invalid, "Couldn't find the student with the respective class and subject where the new grade should be added.");
        }
        
        var student = await this.unitOfWork.StudentRepository
            .FindAsync(x => x.TeacherId == request.TeacherId &&
                            x.Id == request.RelatedStudentId &&
                            x.Classes.Any(c => c.Id == courseGradeEntry.ClassId && c.Subjects.Any(s => s.Id == courseGradeEntry.SubjectId)), asNoTracking: true);

        if (student == null)
        {
            return new Result<GradeModel>(ResultStatus.Invalid, "Couldn't find the student with the respective class and subject where the new grade should be added.");
        }

        var existingGrade = courseGradeEntry.Grades.FirstOrDefault(x => x.Id == request.GradeId);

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
                Type = existingGrade.Type,
                RelatedStudentId = existingGrade.StudentId,
                Comment = existingGrade.Comment
            });
        }

        var newGrade = new Grade
        {
            CourseGradeEntry = courseGradeEntry,
            StudentId = request.RelatedStudentId,
            GradePoints = request.GradePoints,
            Type = request.GradeType,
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
            Type = newGrade.Type,
            RelatedStudentId = newGrade.StudentId,
            Comment = newGrade.Comment
        });
    }

    public async Task DeleteGradeAsync(Guid gradeId, Guid teacherId)
    {
        await this.unitOfWork.GradeRepository.DeleteAsync(x => x.Id == gradeId && x.Student.TeacherId == teacherId);

        await this.unitOfWork.SaveChangesAsync();
    }
}
