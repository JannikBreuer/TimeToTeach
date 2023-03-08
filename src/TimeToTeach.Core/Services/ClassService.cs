using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Services;

public class ClassService : IClassService
{
    private readonly IUnitOfWork unitOfWork;

    public ClassService(IUnitOfWork unitOfWork)
    {
        this.unitOfWork = unitOfWork;
    }

    public async Task<Result<IList<Class>>> GetList(Guid teacherId)
    {
        var classes = await this.unitOfWork.ClassRepository.FindMultipleAsync(x => x.TeacherId == teacherId);

        return new Result<IList<Class>>(classes);
    }

    public async Task<Result<Class>> CreateAsync(string name, Guid teacherId, string subjectName)
    {
        var existingSubject = await this.unitOfWork.SubjectRepository.FindAsync(x => x.Name == subjectName && x.TeacherId == teacherId);

        if (existingSubject == null)
        {
            return new Result<Class>(ResultStatus.NotFound, $"Subject with the name '{subjectName}' does not exist.");
        }

        if (await this.unitOfWork.ClassRepository.AnyAsync(x => x.Name == name && x.TeacherId == teacherId))
        {
            return new Result<Class>(ResultStatus.Conflict, "A class with the name already exists!");
        }

        var newClass = new Class
        {
            Name = name,
            Subjects = new List<Subject> { existingSubject },
            TeacherId = teacherId
        };

        await this.unitOfWork.ClassRepository.AddAsync(newClass);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Class>(newClass);
    }

    public async Task<Result> DeleteAsync(string name, Guid teacherId)
    {
        var existingClass = await this.unitOfWork.ClassRepository.FindAsync(x => x.Name == name && x.TeacherId == teacherId);

        if (existingClass == null)
        {
            return Result.NotFound($"A class with the name '{name}' does not exist.");
        }

        // Delete all grades that are related with this class
        await this.unitOfWork.GradeRepository.DeleteWhereAsync(x => x.Class.Id == existingClass.Id);

        this.unitOfWork.ClassRepository.Delete(existingClass);

        await this.unitOfWork.SaveChangesAsync();

        return Result.Success();
    }

    public async Task DeleteClassesAsync(IList<Class> classesToDelete)
    {
        ArgumentNullException.ThrowIfNull($"The parameter '{nameof(classesToDelete)}' can not be null.");

        var classNames = classesToDelete.Select(x => x.Name);

        await this.unitOfWork.GradeRepository.DeleteWhereAsync(x => classNames.Contains(x.Class.Name));

        this.unitOfWork.ClassRepository.DeleteRange(classesToDelete);

        await this.unitOfWork.SaveChangesAsync();
    }

    public async Task<Result<Class>> RenameClassAsync(string oldClassName, string newClassName, Guid teacherId)
    {
        var classToUpdate = await this.unitOfWork.ClassRepository.FindAsync(x => x.Name == oldClassName && x.TeacherId == teacherId);

        if (classToUpdate == null)
        {
            return new Result<Class>(ResultStatus.NotFound,
                $"The class with the name '{oldClassName}' could not be found.");
        }

        classToUpdate.Name = newClassName;

        this.unitOfWork.ClassRepository.Update(classToUpdate);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Class>(classToUpdate);
    }

    // public async Task<Result<Class>> UpdateClassAsync(UpdateClass request)
    // {
    //     var classToUpdate = await this.unitOfWork.ClassRepository.FindIncludeStudentsAsync(x => x.Name == request.Name && x.TeacherId == request.TeacherId);
    //
    //     if (classToUpdate == null)
    //     {
    //         return new Result<Class>(ResultStatus.NotFound,
    //             $"The class with the name '{request.Name}' could not be found.");
    //     }
    //
    //     // var students = await this.unitOfWork.StudentRepository.
    // }
}
