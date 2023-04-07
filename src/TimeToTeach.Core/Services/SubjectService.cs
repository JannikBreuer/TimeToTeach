using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;

namespace TimeToTeach.Core.Services;

public class SubjectService : ISubjectService
{
    private readonly IUnitOfWork unitOfWork;
    private readonly IClassService classService;

    public SubjectService(IUnitOfWork unitOfWork,
        IClassService classService)
    {
        this.unitOfWork = unitOfWork;
        this.classService = classService;
    }

    public async Task<Result<Subject>> CreateSubjectAsync(string name, Guid teacherId)
    {
        if (await this.unitOfWork.SubjectRepository.AnyAsync(x => x.Name == name && x.TeacherId == teacherId))
        {
            return new Result<Subject>(ResultStatus.Conflict, $"A subject with the name '{name}' already exists!");
        }

        var subject = new Subject
        {
            Name = name,
            TeacherId = teacherId
        };

        await this.unitOfWork.SubjectRepository.AddAsync(subject);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Subject>(subject);
    }

    public async Task<Result<Subject>> GetByNameAsync(string subjectName, Guid teacherId)
    {
        var subject = await this.unitOfWork.SubjectRepository
            .FindAsync(x => x.Name == subjectName && x.TeacherId == teacherId, true);

        if (subject == null)
        {
            return new Result<Subject>(ResultStatus.NotFound, $"Couldn't find a Subject with the name {subjectName}");
        }

        return new Result<Subject>(subject);
    }

    public async Task<IList<Subject>> GetListAsync(Guid teacherId)
    {
        return await this.unitOfWork.SubjectRepository
            .FindMultipleAsync(x => x.TeacherId == teacherId, true);
    }

    public async Task<Result<IList<Class>>> GetClassesFromSubjectAsync(string subjectName, Guid teacherId)
    {
        var result = await this.unitOfWork.SubjectRepository.FindIncludeClassesAsync(x => x.Name == subjectName && x.TeacherId == teacherId);

        return result == null
            ? new Result<IList<Class>>(ResultStatus.NotFound, $"A subject with the name '{subjectName} does not exists!'")
            : new Result<IList<Class>>(result.Classes);
    }

    public async Task<Result> DeleteAsync(string name, Guid teacherId)
    {
        var subject = await this.unitOfWork.SubjectRepository
            .FindAsync(x => x.Name == name && x.TeacherId == teacherId, true);

        if (subject == null)
        {
            return Result.NotFound($"Can not delete the subject with the name '{name}' since the subject does not exist.");
        }

        this.unitOfWork.SubjectRepository.Delete(subject);

        await this.unitOfWork.SaveChangesAsync();

        return Result.Success();
    }

    public async Task DeleteSubjectsAsync(IList<Subject> subjectsToDelete)
    {
        var classesToDelete = subjectsToDelete.SelectMany(x => x.Classes).ToList();

        await this.classService.DeleteClassesAsync(classesToDelete);

        this.unitOfWork.SubjectRepository.DeleteRange(subjectsToDelete);

        await this.unitOfWork.SaveChangesAsync();
    }

    public async Task<Result<Subject>> AddClassToSubjectAsync(string subjectName, string className, Guid teacherId)
    {
        var subjectToUpdate = await this.unitOfWork.SubjectRepository.FindIncludeClassesAsync(x => x.Name == subjectName && x.TeacherId == teacherId);

        if (subjectToUpdate == null)
        {
            return new Result<Subject>(ResultStatus.NotFound,
                $"The subject with the name '{subjectName}' could not be found.");
        }

        var classToAdd = await this.unitOfWork.ClassRepository
            .FindAsync(x => x.Name == className && x.TeacherId == teacherId, true);

        if (classToAdd == null)
        {
            return new Result<Subject>(ResultStatus.NotFound, $"The class with the name '{className} could not be found'.");
        }

        if (subjectToUpdate.Classes.Contains(classToAdd))
        {
            return new Result<Subject>(ResultStatus.Conflict, $"The subject '{subjectName}' already contains the class {className}'.");
        }

        subjectToUpdate.Classes.Add(classToAdd);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Subject>(subjectToUpdate);
    }

    public async Task<Result<Subject>> RemoveClassFromSubjectAsync(string subjectName, string className, Guid teacherId)
    {
        var subjectToUpdate = await this.unitOfWork.SubjectRepository.FindIncludeClassesAsync(x => x.Name == subjectName && x.TeacherId == teacherId);

        if (subjectToUpdate == null)
        {
            return new Result<Subject>(ResultStatus.NotFound,
                $"The subject with the name '{subjectName}' could not be found.");
        }

        var classToDelete = subjectToUpdate.Classes.FirstOrDefault(x => x.Name == className);

        if (classToDelete == null)
        {
            return new Result<Subject>(ResultStatus.NotFound,
                $"The class with the name '{className}' could not be found.");
        }

        subjectToUpdate.Classes.Remove(classToDelete);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Subject>(subjectToUpdate);
    }

    public async Task<Result<Subject>> RenameSubjectAsync(string oldSubjectName, string newSubjectName, Guid teacherId)
    {
        var subjectToUpdate = await this.unitOfWork.SubjectRepository
            .FindAsync(x => x.Name == oldSubjectName && x.TeacherId == teacherId, false);

        if (subjectToUpdate == null)
        {
            return new Result<Subject>(ResultStatus.NotFound,
                $"The subject with the name '{oldSubjectName}' could not be found.");
        }

        subjectToUpdate.Name = newSubjectName;

        this.unitOfWork.SubjectRepository.Update(subjectToUpdate);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Subject>(subjectToUpdate);
    }
}
