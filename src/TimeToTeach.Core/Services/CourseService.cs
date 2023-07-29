using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Services;

public class CourseService : ICourseService
{
    private readonly IUnitOfWork unitOfWork;

    public CourseService(IUnitOfWork unitOfWork)
    {
        this.unitOfWork = unitOfWork;

    }

    public async Task<List<Course>> GetCoursesAsync(Guid teacherId)
    {
        return (await this.unitOfWork.CourseRepository
            .FindMultipleAsync(x => x.TeacherId == teacherId, true)).ToList();
    }
    
    public async Task<List<Course>> GetCoursesBySubjectAsync(Guid teacherId, string subjectName)
    {
        return (await this.unitOfWork.CourseRepository
            .FindMultipleAsync(x => x.TeacherId == teacherId && x.Subject.Name == subjectName, true)).ToList();
    }
    
    public async Task<Result<Course>> GetCourseAsync(Guid courseId, Guid teacherId)
    {
        var existingCourse = await this.unitOfWork.CourseRepository.FindAsync(x => x.Id == courseId && x.TeacherId == teacherId, true);

        if (existingCourse == null)
        {
            return new Result<Course>(ResultStatus.NotFound, $"Couldn't find a course with the id '${courseId}'.");
        }

        return new Result<Course>(existingCourse);
    }

    public async Task<Result<Course>> GetCourseByClassAndSubjectAsync(Guid classId, Guid subjectId)
    {
        var existingCourse = await this.unitOfWork.CourseRepository.FindAsync(x => x.ClassId == classId && x.SubjectId == subjectId, true);

        if (existingCourse == null)
        {
            return new Result<Course>(ResultStatus.NotFound, $"Couldn't find a course that belongs to the class '{classId}' and the subject '{subjectId}'.");
        }

        return new Result<Course>(existingCourse);
    }

    public async Task<Result<Course>> CreateCourseAsync(Guid classId, Guid subjectId, Guid teacherId)
    {
        var existingCourse = await this.unitOfWork.CourseRepository.FindAsync(x => x.TeacherId == teacherId && x.ClassId == classId && x.SubjectId == subjectId, true);

        if (existingCourse != null)
        {
            return new Result<Course>(ResultStatus.Conflict, $"A course for the class '{classId}' and the subject '{subjectId}' already exist.");
        }

        var course = new Course
        {
            ClassId = classId,
            SubjectId = subjectId,
            TeacherId = teacherId
        };

        var existingClass = await this.unitOfWork.ClassRepository.FindAsync(x => x.Id == classId && x.TeacherId == teacherId, true);

        if (existingClass == null)
        {
            return new Result<Course>(ResultStatus.NotFound, $"A class with the id '{classId}' doesn't exist.");
        }

        var existingSubject = await this.unitOfWork.SubjectRepository.FindAsync(x => x.Id == subjectId && x.TeacherId == teacherId, true);

        if (existingSubject == null)
        {
            return new Result<Course>(ResultStatus.NotFound, $"A subject with the id '{subjectId}' doesn't exist.");
        }
        
        var newCourse = await this.unitOfWork.CourseRepository.AddAsync(course);

        return new Result<Course>(newCourse);
    }

    public async Task DeleteCourseAsync(Guid teacherId, Guid courseId)
    {
        var existingCourse = await this.unitOfWork.CourseRepository.FindAsync(x => x.TeacherId == teacherId && x.Id == courseId, false);

        if (existingCourse == null)
        {
            return;
        }

        this.unitOfWork.CourseRepository.Delete(existingCourse);
    }
    
    public async Task DeleteCourseAsync(Guid teacherId, string className, string subjectName)
    {
        var existingCourse = await this.unitOfWork.CourseRepository.FindAsync(x => x.TeacherId == teacherId && x.Subject.Name == subjectName && x.Class.Name == className, false);

        if (existingCourse == null)
        {
            return;
        }

        this.unitOfWork.CourseRepository.Delete(existingCourse);
    }
}
