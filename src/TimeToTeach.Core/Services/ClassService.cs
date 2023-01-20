using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;

namespace TimeToTeach.Core.Services;

public class ClassService : IClassService
{
    private readonly IUnitOfWork unitOfWork;

    public ClassService(IUnitOfWork unitOfWork)
    {
        this.unitOfWork = unitOfWork;
    }

    public async Task<Result<IList<Class>>> GetListBySubjectAsync(string subjectName, Guid teacherId)
    {
        var subject = await this.unitOfWork.SubjectRepository.FindAsync(x => x.Name == subjectName && x.TeacherId == teacherId);

        if (subject == null)
        {
            return new Result<IList<Class>>(ResultStatus.NotFound, $"A subject with the name '{subjectName}' does not exist.");
        }

        var classes = await this.unitOfWork.ClassRepository.FindMultipleAsync(x => x.SubjectId == subject.Id);

        return new Result<IList<Class>>(classes);
    }

    public async Task<Result<Class>> CreateAsync(string name, string subjectName, Guid teacherId)
    {
        var existingSubject = await this.unitOfWork.SubjectRepository.FindAsync(x => x.Name == subjectName && x.TeacherId == teacherId);

        if (existingSubject == null)
        {
            return new Result<Class>(ResultStatus.NotFound, $"Subject with the name '{subjectName}' does not exist.");
        }

        if (await this.unitOfWork.ClassRepository.AnyAsync(x => x.Name == name && x.SubjectId == existingSubject.Id))
        {
            return new Result<Class>(ResultStatus.Conflict, "A class with the name already exists!");
        }

        var newClass = new Class
        {
            Name = name,
            SubjectId = existingSubject.Id,
        };

        await this.unitOfWork.ClassRepository.AddAsync(newClass);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Class>(newClass);
    }

    public async Task<Result> DeleteAsync(string name, string subjectName, Guid teacherId)
    {
        var existingClass = await this.unitOfWork.ClassRepository.FindAsync(x => x.Name == name && x.Subject.Name == subjectName && x.Subject.TeacherId == teacherId);

        if (existingClass == null)
        {
            return Result.NotFound($"A class with the name '{name}' does not exist.");
        }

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

    public async Task<Result<Class>> RenameClassAsync(string subjectName, string oldClassName, string newClassName, Guid teacherId)
    {
        var classToUpdate = await this.unitOfWork.ClassRepository.FindAsync(x => x.Name == oldClassName && x.Subject.Name == subjectName && x.Subject.TeacherId == teacherId);

        if (classToUpdate == null)
        {
            return new Result<Class>(ResultStatus.NotFound,
                $"The subject with the name '{subjectName}' or the corresponding class with the name '{oldClassName}' could not be found.");
        }

        classToUpdate.Name = newClassName;

        this.unitOfWork.ClassRepository.Update(classToUpdate);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Class>(classToUpdate);
    }
}
