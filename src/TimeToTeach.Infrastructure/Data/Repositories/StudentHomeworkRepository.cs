using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;
using TimeToTeach.Core.Models.Homework;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class StudentHomeworkRepository : BaseRepository<StudentHomework>, IStudentHomeworkRepository
{
    public StudentHomeworkRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }

    public async Task<Dictionary<HomeworkCompletionStatus, int>> GetStudentHomeworkStatistic(int studentId, int courseId, DateOnly from, DateOnly to)
    {
        return await this.GetQueryable(true)
            .Where(x => x.StudentId == studentId && x.Homework.CourseBookEntry.CourseId == courseId && x.Homework.CourseBookEntry.Date  >= from && x.Homework.CourseBookEntry.Date <= to)
            .GroupBy(sa => sa.CompletionStatus)
            .ToDictionaryAsync(group => group.Key,
                group => group.Count());
    }
}
