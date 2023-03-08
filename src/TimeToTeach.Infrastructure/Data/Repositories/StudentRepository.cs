using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class StudentRepository: BaseRepository<Student>, IStudentRepository
{
    public StudentRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }

    public async Task<Student> FindIncludeClassesAsync(Expression<Func<Student, bool>> expression)
    {
        return await this.DbSet.Include(x => x.Classes).FirstOrDefaultAsync(expression);
    }

    public async Task<IList<Student>> FindMultipleIncludeClassesAsync(Expression<Func<Student, bool>> expression)
    {
        return await this.DbSet.Include(x => x.Classes)
            .Where(expression)
            .ToListAsync();
    }
}