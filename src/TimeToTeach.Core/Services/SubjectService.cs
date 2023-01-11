using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;

namespace TimeToTeach.Core.Services;

public class SubjectService : ISubjectService
{
    private readonly IUnitOfWork unitOfWork;

    public SubjectService(IUnitOfWork unitOfWork)
    {
        this.unitOfWork = unitOfWork;
    }

    public async Task<Result<Subject>> CreateSubjectAsync(string name, Guid teacherId)
    {
        ArgumentNullException.ThrowIfNull(teacherId);

        var existingSubject = await this.unitOfWork.SubjectRepository.FindMultipleAsync(x => x.Name == name && x.TeacherId == teacherId);

        // Todo: Implement ResultStatus for empty Parameter.
        // if (string.IsNullOrEmpty(name))
        // {
        //     return new Result<Subject>()
        // }

        if (existingSubject != null)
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

    public async Task<IList<Subject>> GetListAsync(Guid teacherId)
    {
        ArgumentNullException.ThrowIfNull(teacherId);

        return await this.unitOfWork.SubjectRepository.FindMultipleIncludeClassesAsync(x => x.TeacherId == teacherId);
    }
}
