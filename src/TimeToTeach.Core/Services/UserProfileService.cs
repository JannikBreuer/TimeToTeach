using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;

namespace TimeToTeach.Core.Services;

public class UserProfileService : IUserProfileService
{
    private readonly IUnitOfWork unitOfWork;

    public UserProfileService(IUnitOfWork unitOfWork)
    {
        this.unitOfWork = unitOfWork;
    }

    // Todo: Add caching.
    public async Task<UserProfile> GetUserProfileCached(string email)
    {
        return await this.unitOfWork.UserProfileRepository.GetByEmailAsync(email);
    }
}
