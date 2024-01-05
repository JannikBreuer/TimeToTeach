
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models.Student;

namespace TimeToTeach.Core.Interfaces.Repositories;

public interface IStudentAttendanceRepository : IBaseRepository<StudentAttendance>
{
    Task<Dictionary<StudentAttendanceStatus, int>> GetCourseAttendanceStatisticAsync(int studentId, int courseId, DateOnly from, DateOnly to);
}
