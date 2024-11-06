using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Student;

namespace TimeToTeach.Core.Interfaces.Services;

public interface IStudentService
{
    Task<Result<Student>> RemoveClassFromStudentAsync(string className, int studentId, int teacherId);

    Task DeleteAsync(int studentId, int teacherId);

    Task<Result> DeleteRangeAsync(List<int> studentIds, int teacherId);

    Task<Result<Student>> AddClassToStudentAsync(string className, int studentId, int teacherId);

    Task<Result<Student>> CreateStudentAsync(CreateStudent request);

    Task<IList<Student>> GetListIncludeClassesAsync(int teacherId);

    Task<Result<Student>> UpdateStudentAsync(UpdateStudent request);

    Task<Result> ImportStudents(ImportStudents request);

    Task<Result<Student>> GetStudentAsync(int id, int teacherId);

    Task<Result<Dictionary<StudentAttendanceStatus, int>>> GetAttendanceStatisticAsync(int studentId, int courseId, int teacherId, DateOnly from, DateOnly to);
}
