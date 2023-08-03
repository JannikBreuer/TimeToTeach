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
        return await this.unitOfWork.CourseRepository
            .FindMultipleIncludeClassAndSubjectAsync(x => x.TeacherId == teacherId, true);
    }
    
    public async Task<List<Course>> GetCoursesBySubjectAsync(Guid teacherId, string subjectName)
    {
        return (await this.unitOfWork.CourseRepository
            .FindMultipleAsync(x => x.TeacherId == teacherId && x.Subject.Name == subjectName, true)).ToList();
    }
    
    public async Task<Result<Course>> GetCourseAsync(Guid courseId, Guid teacherId)
    {
        var existingCourse = await this.unitOfWork.CourseRepository.FindIncludeClassAndSubjectAsync(x => x.Id == courseId && x.TeacherId == teacherId, true);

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

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Course>(newCourse);
    }

    public async Task<Result<List<Course>>> CreateCoursesForOneSubjectAsync(Guid subjectId, List<Guid> classIds, Guid teacherId)
    {
        var subject = await this.unitOfWork.SubjectRepository.FindAsync(x => x.TeacherId == teacherId && x.Id == subjectId, false);

        if (subject == null)
        {
            return new Result<List<Course>>(ResultStatus.NotFound, $"A subject with the id '{subjectId}' doesn't exist.");
        }
        
        var existingClasses =
            await this.unitOfWork.ClassRepository.FindMultipleAsync(x => x.TeacherId == teacherId && classIds.Contains(x.Id), false);

        if (existingClasses.Count != classIds.Count)
        {
            return new Result<List<Course>>(ResultStatus.Invalid, $"Some of the provided classes doesn't exist.");
        }
        
        var existingCourses = await this.unitOfWork.CourseRepository.FindMultipleAsync(x => x.TeacherId == teacherId && x.SubjectId == subjectId, true);

        if (existingCourses.Select(x => x.ClassId).Intersect(classIds).Any())
        {
            return new Result<List<Course>>(ResultStatus.Invalid, $"Couldn't create courses, because some courses with the same class & subject combination exist.");
        }
        
        var newCourses = existingClasses.Select(existingClass => new Course
        {
            Class = existingClass,
            Subject = subject,
            TeacherId = teacherId
        }).ToList();

        var addedCourses = await this.unitOfWork.CourseRepository.AddRangeAsync(newCourses);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<List<Course>>(addedCourses);
    }

    public async Task DeleteCourseAsync(Guid teacherId, Guid courseId)
    {
        var existingCourse = await this.unitOfWork.CourseRepository.FindAsync(x => x.TeacherId == teacherId && x.Id == courseId, false);

        if (existingCourse == null)
        {
            return;
        }

        this.unitOfWork.CourseRepository.Delete(existingCourse);
        
        await this.unitOfWork.SaveChangesAsync();
    }
    
    public async Task DeleteCourseAsync(Guid teacherId, string className, string subjectName)
    {
        var existingCourse = await this.unitOfWork.CourseRepository.FindAsync(x => x.TeacherId == teacherId && x.Subject.Name == subjectName && x.Class.Name == className, false);

        if (existingCourse == null)
        {
            return;
        }

        this.unitOfWork.CourseRepository.Delete(existingCourse);
        
        await this.unitOfWork.SaveChangesAsync();
    }
}
