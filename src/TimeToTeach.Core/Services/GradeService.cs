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
        return (await this.unitOfWork.ClassRepository.GetGradesWithTypeFromClassWithSubjectAsync(classId, subjectId, gradeType, teacherId, true)).Select(g => new GradeModel
        {
            Id = g.Id,
            GradeWithSign = g.GradeWithSign,
            GradeNumber = GetGradeAsNumber(g.GradeWithSign),
            CreatedAt = g.CreatedAt,
            GradeFieldId = g.GradeFieldId,
            Type = g.Type,
            RelatedStudentId = g.StudentId
        }).ToList();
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
            return new Result<IList<Grade>>(ResultStatus.Invalid, "Couldn't find all students with the respective classes and subject where the new grades should be added.");
        }

        var gradesToAdd = request.NewGrades.Select(x => new Grade
        {
            ClassId = request.RelatedClassId,
            SubjectId = request.RelatedSubjectId,
            StudentId = x.RelatedStudentId,
            GradeWithSign = x.GradeWithSign,
            // In the frontend your just able to add grades of one specific type that is why the grade type is not defined per grade.
            Type = request.GradeType,
            Id = Guid.NewGuid(),
            GradeFieldId = x.GradeFieldId
        }).ToList();

        await this.unitOfWork.GradeRepository.AddRangeAsync(gradesToAdd);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<IList<Grade>>(gradesToAdd);
    }

    public async Task<Result<GradeModel>> CreateOrUpdateGradeAsync(CreateOrUpdateGrade request)
    {
        var student = await this.unitOfWork.StudentRepository
            .FindAsync(x => x.TeacherId == request.TeacherId &&
                            x.Id == request.RelatedStudentId &&
                            x.Classes.Any(c => c.Id == request.RelatedClassId && c.Subjects.Any(s => s.Id == request.RelatedSubjectId)), asNoTracking: true);

        if (student == null)
        {
            return new Result<GradeModel>(ResultStatus.Invalid, "Couldn't find the student with the respective class and subject where the new grade should be added.");
        }

        var existingGrade =await this.unitOfWork.GradeRepository
            .FindAsync(x => x.GradeFieldId == request.GradeFieldId
                            && x.StudentId == request.RelatedStudentId
                            && x.ClassId == request.RelatedClassId
                            && x.SubjectId == request.RelatedSubjectId, false);

        if (existingGrade != null)
        {
            existingGrade.GradeWithSign = request.GradeWithSign;

            await this.unitOfWork.SaveChangesAsync();

            return new Result<GradeModel>(new GradeModel
            {
                Id = existingGrade.Id,
                GradeWithSign = existingGrade.GradeWithSign,
                GradeNumber = GetGradeAsNumber(existingGrade.GradeWithSign),
                CreatedAt = existingGrade.CreatedAt,
                GradeFieldId = existingGrade.GradeFieldId,
                Type = existingGrade.Type,
                RelatedStudentId = existingGrade.StudentId
            });
        }

        var newGrade = new Grade
        {
            ClassId = request.RelatedClassId,
            SubjectId = request.RelatedSubjectId,
            StudentId = request.RelatedStudentId,
            GradeWithSign = request.GradeWithSign,
            Type = request.GradeType,
            Id = Guid.NewGuid(),
            GradeFieldId = request.GradeFieldId
        };

        await this.unitOfWork.GradeRepository.AddAsync(newGrade);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<GradeModel>(new GradeModel
        {
            Id = newGrade.Id,
            GradeWithSign = newGrade.GradeWithSign,
            GradeNumber = GetGradeAsNumber(newGrade.GradeWithSign),
            CreatedAt = newGrade.CreatedAt,
            GradeFieldId = newGrade.GradeFieldId,
            Type = newGrade.Type,
            RelatedStudentId = newGrade.StudentId
        });
    }

    public async Task DeleteGradeAsync(Guid gradeId, Guid teacherId)
    {
        await this.unitOfWork.GradeRepository.DeleteAsync(x => x.Id == gradeId && x.Student.TeacherId == teacherId);

        await this.unitOfWork.SaveChangesAsync();
    }

    private static float GetGradeAsNumber(string gradeWithSign)
    {
        var number = float.Parse(gradeWithSign[0].ToString());

        if (gradeWithSign.Length > 1)
        {
            var numberSign = gradeWithSign[1];

            if (numberSign == '+')
            {
                return number - 0.3f;
            }

            return number + 0.3f;
        }

        return number;
    }
}
