using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;

namespace TimeToTeach.Core.Services;

public class TeacherService : ITeacherService
{
    private readonly IUnitOfWork unitOfWork;

    public TeacherService(IUnitOfWork unitOfWork)
    {
        this.unitOfWork = unitOfWork;
    }

    public async Task<Teacher> GetByEmailAsync(string email)
    {
        // Todo: Add caching.
        return await this.unitOfWork.TeacherRepository.GetByEmailAsync(email);
    }
}
