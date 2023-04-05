using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Services;

public class StudentService : IStudentService
{
    private readonly IUnitOfWork unitOfWork;

    public StudentService(IUnitOfWork unitOfWork)
    {
        this.unitOfWork = unitOfWork;
    }

    public async Task<Result<Student>> CreateStudentAsync(CreateStudent request)
    {
        var newStudent = new Student
        {
            FirstName = request.FirstName,
            LastName = request.LastName,
            TeacherId = request.TeacherId,
            Id = Guid.NewGuid()
        };

        if(request.ClassNames.Any())
        {
            newStudent.Classes = (await this.unitOfWork.ClassRepository
                .FindMultipleAsync(x => x.TeacherId == request.TeacherId && request.ClassNames.Contains(x.Name), true)).ToList();
        }

        await this.unitOfWork.StudentRepository.AddAsync(newStudent);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Student>(newStudent);
    }

    public async Task<Result<Student>> UpdateStudentAsync(UpdateStudent request)
    {
        var studentToEdit = await this.unitOfWork.StudentRepository.FindIncludeClassesAsync(x => x.TeacherId == request.TeacherId && x.Id == request.StudentId, false);

        if (studentToEdit == null)
        {
            return new Result<Student>(ResultStatus.NotFound, $"The student with the id '{request.StudentId}' does not exists");
        }

        var classesToAdd = await this.unitOfWork.ClassRepository
            .FindMultipleAsync(x => request.Classes.Contains(x.Name), true);

        studentToEdit.Classes = classesToAdd.ToList();

        studentToEdit.FirstName = request.FirstName;

        studentToEdit.LastName = request.LastName;

        return new Result<Student>(studentToEdit);
    }

    public async Task<IList<Student>> GetListIncludeClassesAsync(Guid teacherId)
    {
        return await this.unitOfWork.StudentRepository.FindMultipleIncludeClassesAsync(x => x.TeacherId == teacherId, true);
    }

    public async Task<IList<Student>> GetListByClassNameAsync(string className, Guid teacherId)
    {
        return await this.unitOfWork.StudentRepository.FindMultipleAsync(x => x.TeacherId == teacherId && x.Classes.Any(c => c.Name == className), true);
    }

    public async Task<Result> DeleteAsync(Guid studentId, Guid teacherId)
    {
        var student = await this.unitOfWork.StudentRepository.FindAsync(x => x.Id == studentId && teacherId == x.TeacherId, true);

        if (student == null)
        {
            return Result.NotFound($"Can not delete the student with the id '{studentId}' since the student doesnt exist.");
        }

        this.unitOfWork.StudentRepository.Delete(student);

        await this.unitOfWork.SaveChangesAsync();

        return Result.Success();
    }

    public async Task<Result> DeleteRangeAsync(List<Guid> studentIds, Guid teacherId)
    {
        var studentsToDelete = await this.unitOfWork.StudentRepository
            .FindMultipleAsync(x => x.TeacherId == teacherId && studentIds.Contains(x.Id), true);

        if (studentsToDelete.Count < studentIds.Count)
        {
            return Result.Invalid("An error has occurred. Not all students that should be deleted exist");
        }

        this.unitOfWork.StudentRepository.DeleteRange(studentsToDelete);

        await this.unitOfWork.SaveChangesAsync();

        return Result.Success();
    }

    public async Task<Result<Student>> AddClassToStudentAsync(string className, Guid studentId, Guid teacherId)
    {
        var studentToUpdate = await this.unitOfWork.StudentRepository.FindIncludeClassesAsync(x => x.Id == studentId && x.TeacherId == teacherId, false);

        if (studentToUpdate == null)
        {
            return new Result<Student>(ResultStatus.NotFound, $"The student with the id '{studentId}' could not be found.");
        }

        var classToAdd = await this.unitOfWork.ClassRepository
            .FindAsync(x => x.Name == className && x.TeacherId == teacherId, true);

        if (classToAdd == null)
        {
            return new Result<Student>(ResultStatus.NotFound, $"The class with the name '{className} could not be found'.");
        }

        if (studentToUpdate.Classes.Contains(classToAdd))
        {
            return new Result<Student>(ResultStatus.Conflict, $"The student with the id '{studentId}' already contains the class {className}'.");
        }

        studentToUpdate.Classes.Add(classToAdd);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Student>(studentToUpdate);
    }

    public async Task<Result<Student>> RemoveClassFromStudentAsync(string className, Guid studentId, Guid teacherId)
    {
        var studentToUpdate = await this.unitOfWork.StudentRepository.FindIncludeClassesAsync(x => x.Id == studentId && x.TeacherId == teacherId, false);

        if (studentToUpdate == null)
        {
            return new Result<Student>(ResultStatus.NotFound,
                $"The student with the id '{studentId}' could not be found.");
        }

        var classToDelete = studentToUpdate.Classes.FirstOrDefault(x => x.Name == className);

        if (classToDelete == null)
        {
            return new Result<Student>(ResultStatus.NotFound,
                $"The class with the name '{className}' could not be found.");
        }

        studentToUpdate.Classes.Remove(classToDelete);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Student>(studentToUpdate);
    }
}
