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

    public async Task<IList<Grade>> GetFromSubjectClassAndGradeTypeAsync(Guid subjectId, Guid classId, GradeType gradeType, Guid teacherId)
    {
        // We are just returning a empty list if the class with the subject and class doesn't exist.

        // A other solution would be the following: First get class by classId and subject id --> Include all grades --> Filter grades. That would bring the following disadvantage:
        // We would have to include all grades from a class.
        return await this.unitOfWork.ClassRepository.GetGradesWithTypeFromClassWithSubjectAsync(classId, subjectId, gradeType, teacherId, true);
    }

    public async Task<Result<IList<Grade>>> CreateGradesAsync(CreateGrades request)
    {
        var affectedStudents = request.NewGrades.DistinctBy(x => x.RelatedStudentId).ToList();

        // Find all students with the corresponding class and subject to make sure
        // that all three dependencies of the grade exist.
        var students = await this.unitOfWork.StudentRepository
            .FindMultipleAsync(x => affectedStudents.Any(g => g.RelatedStudentId == x.Id && x.TeacherId == request.TeacherId) && x.Classes.Any(cs => cs.Id == request.RelatedClassId && cs.Subjects.Any(s => s.Id == request.RelatedSubjectId)), true);

        // we want to make sure that the teacher has access to all the students.
        if (students.Count < affectedStudents.Count)
        {
            return new Result<IList<Grade>>(ResultStatus.Invalid, "Couldn't find all students that should be created");
        }

        var gradesToAdd = request.NewGrades.Select(x => new Grade
        {
            ClassId = request.RelatedClassId,
            SubjectId = request.RelatedSubjectId,
            StudentId = x.RelatedStudentId,
            GradeNumber = x.GradeNumber,
            // In the frontend your just able to add grades of one specific type that is why the grade type is not defined per grade.
            Type = request.GradeType,
            Id = Guid.NewGuid(),
            GradeFieldId = x.GradeFieldId
        }).ToList();

        await this.unitOfWork.GradeRepository.AddRangeAsync(gradesToAdd);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<IList<Grade>>(gradesToAdd);
    }
}
