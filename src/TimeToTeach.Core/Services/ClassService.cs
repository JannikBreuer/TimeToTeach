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

    public async Task<IList<Class>> GetListBySubjectAsync(Guid subjectId)
    {
        ArgumentNullException.ThrowIfNull(subjectId);

        return await this.unitOfWork.ClassRepository.FindMultipleAsync(x => x.SubjectId == subjectId);
    }

    public async Task<Result<Class>> CreateAsync(string name, Guid subjectId)
    {
        ArgumentNullException.ThrowIfNull(subjectId);

        var existingClass = this.unitOfWork.ClassRepository.FindMultipleAsync(x => x.Name == name && x.SubjectId == subjectId);

        if (existingClass != null)
        {
            return new Result<Class>(ResultStatus.Conflict, "A class with the name already exists!");
        }

        var newClass = new Class
        {
            Name = name,
            SubjectId = subjectId,
        };

        await this.unitOfWork.ClassRepository.AddAsync(newClass);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Class>(newClass);
    }
}
