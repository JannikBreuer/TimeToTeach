using Microsoft.EntityFrameworkCore;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces.Repositories;
using TimeToTeach.Core.Models.Student;

namespace TimeToTeach.Infrastructure.Data.Repositories;

public class StudentAttendanceRepository : BaseRepository<StudentAttendance>, IStudentAttendanceRepository
{
    public StudentAttendanceRepository(TimeToTeachContext dbContext) : base(dbContext)
    {
    }


    public async Task<Dictionary<StudentAttendanceStatus, int>> GetCourseAttendanceStatisticAsync(int studentId, int courseId, DateOnly from, DateOnly to)
    {
        return await this.GetQueryable(true).Where(x => x.StudentId == studentId && x.CourseBookEntry.CourseId == courseId && x.CourseBookEntry.Date >= from && x.CourseBookEntry.Date <= to)
            .GroupBy(sa => sa.Status)
            .ToDictionaryAsync(group => group.Key,
                group => group.Count());
    }
}
