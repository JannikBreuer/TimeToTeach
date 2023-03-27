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

    public async Task<Result<IList<Grade>>> GetFromStudentClassAndGradeTypeAsync(Guid studentId, string className, GradeType gradeType, Guid teacherId)
    {
        var studentExists = await this.unitOfWork.StudentRepository
            .AnyAsync(x => x.Id == studentId && x.TeacherId == teacherId && x.Classes.Any(x => x.Name == className));

        if (!studentExists)
        {
            return new Result<IList<Grade>>(ResultStatus.NotFound, $"Couldn't find a student with the id '{studentId}'.");
        }

        // Todo: Add Date filter. Maybe pass the filter via frontend
        var grades = await this.unitOfWork.GradeRepository
            .FindMultipleAsync(x => x.StudentId == studentId && x.Class.Name == className && x.Type == gradeType, false);

        return new Result<IList<Grade>>(grades);
    }

    public async Task<Result<IList<Grade>>> CreateGradesAsync(IList<CreateGrade> createGradeBatchRequest)
    {
        // Find all students with the corresponding class and subject to make sure
        // that all three dependencies of the grade exist.
        var students = await this.unitOfWork.StudentRepository.FindMultipleAsync(x => createGradeBatchRequest
            .Any(y => x.Classes.Any(cs => cs.Id == y.RelatedClassId && cs.Subjects.Any(s => s.Id == y.RelatedSubjectId))), true);

        if (students.Count < createGradeBatchRequest.Count)
        {
            return new Result<IList<Grade>>(ResultStatus.Invalid, "Couldn't find all students that should be created");
        }

        var gradesToAdd = createGradeBatchRequest.Select(x => new Grade
        {
            ClassId = x.RelatedClassId,
            SubjectId = x.RelatedSubjectId,
            StudentId = x.RelatedStudentId,
            GradeNumber = x.GradeNumber,
            Type = x.GradeType,
            Id = Guid.NewGuid()
        }).ToList();

        await this.unitOfWork.GradeRepository.AddRangeAsync(gradesToAdd);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<IList<Grade>>(gradesToAdd);
    }
}
