using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;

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
    
    public async Task DeleteAsync(string name, Guid teacherId)
    {
        await this.unitOfWork.SubjectRepository.DeleteWhereAsync(x => x.Name == name && x.TeacherId == teacherId);

        // Todo: Check if all courses gets deleted and all the related data (grades etc)
        
        await this.unitOfWork.SaveChangesAsync();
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
