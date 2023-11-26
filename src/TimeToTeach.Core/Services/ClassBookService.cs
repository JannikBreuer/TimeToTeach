using TimeToTeach.Core.Interfaces;

namespace TimeToTeach.Core.Services;

public class ClassBookService(IUnitOfWork unitOfWork)
{
    private readonly IUnitOfWork unitOfWork = unitOfWork;


    public async Task CreateAsync()
    {
        this.unitOfWork.
    }
}
