using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class SubjectRepository: BaseRepository<Subject>, ISubjectRepository
{
    public SubjectRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }

    public async Task<Subject> GetByNameAsync(string name)
    {
        return await this.DbSet.FirstAsync(x => x.Name == name);
    }
}