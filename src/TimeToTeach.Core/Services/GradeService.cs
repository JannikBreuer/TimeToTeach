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
    
    public async Task<Result<GradeModel>> CreateOrUpdateGradeAsync(CreateOrUpdateGrade request)
    {
        var courseGradeEntry =
            await this.unitOfWork.CourseGradeEntryRepository.FindIncludeGradesAsync(x => x.Id == request.RelatedCourseGradeEntryId && x.Course.TeacherId == request.TeacherId, false);

        if (courseGradeEntry == null)
        {
            return new Result<GradeModel>(ResultStatus.Invalid, $"Couldn't find the course grade entry with the id '{request.RelatedCourseGradeEntryId}'.");
        }
        
        var student = await this.unitOfWork.StudentRepository
            .FindAsync(x => x.TeacherId == request.TeacherId &&
                            x.Id == request.RelatedStudentId &&
                            x.Classes.Any(c => c.Id == courseGradeEntry.Course.ClassId && c.Subjects.Any(s => s.Id == courseGradeEntry.Course.SubjectId)), asNoTracking: true);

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
