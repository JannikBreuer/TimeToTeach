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
            return new Result<IList<Grade>>(ResultStatus.Invalid, "Couldn't find all students with the respective classes and subject where the new grades should be added.");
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

    public async Task<Result<Grade>> CreateGradeAsync(CreateGrade createGradeRequest)
    {
        var student = await this.unitOfWork.StudentRepository
            .FindAsync(x => x.TeacherId == createGradeRequest.TeacherId &&
                            x.Id == createGradeRequest.RelatedStudentId &&
                            x.Classes.Any(c => c.Id == createGradeRequest.RelatedClassId && c.Subjects.Any(s => s.Id == createGradeRequest.RelatedSubjectId)), asNoTracking: true);

        if (student == null)
        {
            return new Result<Grade>(ResultStatus.Invalid, "Couldn't find the student with the respective class and subject where the new grade should be added.");
        }

        var newGrade = new Grade
        {
            ClassId = createGradeRequest.RelatedClassId,
            SubjectId = createGradeRequest.RelatedSubjectId,
            StudentId = createGradeRequest.RelatedStudentId,
            GradeNumber = createGradeRequest.GradeNumber,
            Type = createGradeRequest.GradeType,
            Id = Guid.NewGuid(),
            GradeFieldId = createGradeRequest.GradeFieldId
        };

        await this.unitOfWork.GradeRepository.AddAsync(newGrade);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Grade>(newGrade);
    }

    public async Task<Result<Grade>> UpdateGradeAsync(Guid gradeId, Guid teacherId, float gradeNumber)
    {
        var gradeToUpdate = await this.unitOfWork.GradeRepository.FindAsync(x => x.Id == gradeId && x.Student.TeacherId == teacherId, asNoTracking: false);

        if (gradeToUpdate == null)
        {
            return new Result<Grade>(ResultStatus.Invalid, $"Couldn't find a grade with the id '{gradeId}'.");
        }

        gradeToUpdate.GradeNumber = gradeNumber;

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Grade>(gradeToUpdate);
    }

    public async Task DeleteGradeAsync(Guid gradeId, Guid teacherId)
    {
        await this.unitOfWork.GradeRepository.DeleteAsync(x => x.Id == gradeId && x.Student.TeacherId == teacherId);

        await this.unitOfWork.SaveChangesAsync();
    }
}
