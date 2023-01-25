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
            return new Result<Subject>(ResultStatus.Conflict, "A subject with the name already exists!");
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

    public async Task<Subject> FindByNameAsync(string subjectName, Guid teacherId)
    {
        return await this.unitOfWork.SubjectRepository.FindAsync(x => x.Name == subjectName && x.TeacherId == teacherId);
    }

    public async Task<IList<Subject>> GetListAsync(Guid teacherId)
    {
        ArgumentNullException.ThrowIfNull(teacherId);

        return await this.unitOfWork.SubjectRepository.FindMultipleAsync(x => x.TeacherId == teacherId);
    }

    public async Task<Result> DeleteAsync(string name, Guid teacherId)
    {
        var subject = await this.unitOfWork.SubjectRepository.FindAsync(x => x.Name == name && x.TeacherId == teacherId);

        if (subject == null)
        {
            return Result.NotFound($"Can not delete the subject with the name '{name}' since the subject does not exist.");
        }

        var classes = await this.unitOfWork.ClassRepository.FindMultipleAsync(x => x.Subject.Name == name && x.Subject.TeacherId == teacherId);

        await this.classService.DeleteClassesAsync(classes);

        this.unitOfWork.SubjectRepository.Delete(subject);

        await this.unitOfWork.SaveChangesAsync();

        return Result.Success();
    }

    public async Task DeleteSubjectsAsync(IList<Subject> subjectsToDelete)
    {
        ArgumentNullException.ThrowIfNull($"The parameter '{subjectsToDelete}' can not be null.");

        var classesToDelete = subjectsToDelete.SelectMany(x => x.Classes).ToList();

        await this.classService.DeleteClassesAsync(classesToDelete);

        this.unitOfWork.SubjectRepository.DeleteRange(subjectsToDelete);

        await this.unitOfWork.SaveChangesAsync();
    }

    public async Task<Result<Subject>> RenameSubjectAsync(string oldSubjectName, string newSubjectName,  Guid teacherId)
    {
        var subjectToUpdate = await this.unitOfWork.SubjectRepository.FindAsync(x => x.Name == oldSubjectName && x.TeacherId == teacherId);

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
