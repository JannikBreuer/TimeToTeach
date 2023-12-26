using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Class;

namespace TimeToTeach.Core.Services;

public class ClassService : IClassService
{
    private readonly IUnitOfWork unitOfWork;
    private readonly IGradeWeightService gradeWeightService;
    private readonly ICourseService courseService;

    public ClassService(IUnitOfWork unitOfWork, IGradeWeightService gradeWeightService, ICourseService courseService)
    {
        this.unitOfWork = unitOfWork;
        this.gradeWeightService = gradeWeightService;
        this.courseService = courseService;
    }

    public async Task<Result<IList<Class>>> GetList(int teacherId)
    {
        var classes = await this.unitOfWork.ClassRepository.FindMultipleIncludeGradeWeightsAsync(x => x.TeacherId == teacherId, true);

        return new Result<IList<Class>>(classes);
    }

    public async Task<Result<Class>> GetByNameAsync(string className, int teacherId)
    {
        var existingClass = await this.unitOfWork.ClassRepository.FindIncludeGradeWeights(x => x.TeacherId == teacherId && x.Name == className, true);

        if (existingClass == null)
        {
            return new Result<Class>(ResultStatus.NotFound, $"Couldn't find a class with the name {className}");
        }

        return new Result<Class>(existingClass);
    }

    public async Task<Result<Class>> CreateAsync(string name, int teacherId, IList<string> subjectNames, IList<GradeWeightModel> gradeWeights, IList<int> studentIds)
    {
        var existingSubjects = await this.unitOfWork.SubjectRepository.FindMultipleAsync(x => x.TeacherId == teacherId && subjectNames.Contains(x.Name), false);

        if (existingSubjects.Count != subjectNames.Count)
        {
            // Todo: Maybe return a list of names which doesn't exist.
            return new Result<Class>(ResultStatus.NotFound, $"Couldn't find all all related subjects.");
        }

        if (await this.unitOfWork.ClassRepository.AnyAsync(x => x.Name == name && x.TeacherId == teacherId))
        {
            return new Result<Class>(ResultStatus.Conflict, $"A class with the name '{name}' already exists!");
        }

        var newClass = new Class
        {
            Name = name,
            TeacherId = teacherId,
        };

        var result = await this.UpdateStudentsFromClassAsync(teacherId, studentIds, newClass);

        if (!result.IsSuccess)
        {
            return result;
        }

        var validationResult = this.gradeWeightService.ValidateGradeWeights(gradeWeights);

        if (validationResult?.ErrorMessage != null)
        {
            return new Result<Class>(ResultStatus.Invalid, validationResult.ErrorMessage);
        }

        newClass.GradeWeights = gradeWeights.Select(x => new GradeWeight
        {
            Percent = x.Percent,
            Type = x.Type
        }).ToList();

        var newDbClass = await this.unitOfWork.ClassRepository.AddAsync(newClass);

        // We have to save the class befor creating the course.
        // Todo: Maybe do in a transaction and reverte the transaction if the result from 'CreateCourseAsnyc' wasn't successfull
        await this.unitOfWork.SaveChangesAsync();

        if (subjectNames.Count > 0)
        {
            foreach (var subject in existingSubjects)
            {
                await this.courseService.CreateCourseAsync(newDbClass.Id, subject.Id, teacherId);
            }
        }
        
        return new Result<Class>(newDbClass);
    }

    public async Task DeleteAsync(string name, int teacherId)
    {
        var classToDelete = await this.unitOfWork.ClassRepository.FindAsync(x => x.Name == name, false);

        if (classToDelete == null)
        {
            return;
        }

        await this.unitOfWork.CourseRepository.DeleteWhereAsync(x => x.ClassId == classToDelete.Id);
        
        this.unitOfWork.ClassRepository.Delete(classToDelete);

        await this.unitOfWork.SaveChangesAsync();
    }

    public async Task<Result<IList<Student>>> GetStudentsFromClass(string className, int teacherId)
    {
        var requestedClass = await this.unitOfWork.ClassRepository.FindIncludeStudents(x => x.TeacherId == teacherId && x.Name == className, false);

        if (requestedClass == null)
        {
            return new Result<IList<Student>>(ResultStatus.NotFound, $"Couldn't find a class with the name {className}");
        }

        return new Result<IList<Student>>(requestedClass.Students);
    }

    public async Task<Result<Class>> UpdateClassAsync(UpdateClass request)
    {
        var classToUpdate = await this.unitOfWork.ClassRepository.FindIncludeStudentsAndGradeWeightsAsync(x => x.Name == request.Name && x.TeacherId == request.TeacherId, false);

        if (classToUpdate == null)
        {
            return new Result<Class>(ResultStatus.NotFound,
                $"The class with the name '{request.Name}' could not be found.");
        }
        
        if (classToUpdate.Name != request.NewName)
        {
            var existingClassWithTheSameName = await this.unitOfWork.ClassRepository.FindAsync(x => x.Name == request.NewName && x.TeacherId == request.TeacherId, true);

            if (existingClassWithTheSameName != null)
            {
                return new Result<Class>(ResultStatus.Conflict, $"A class with the name '{request.NewName}' already exists.");
            }

            classToUpdate.Name = request.NewName;
        }

        if (!classToUpdate.Students.Select(x => x.Id).SequenceEqual(request.StudentIds))
        {
            var result = await this.UpdateStudentsFromClassAsync(request.TeacherId, request.StudentIds, classToUpdate);

            if (!result.IsSuccess)
            {
                return result;
            } 
        }
        
        var validationResult = this.gradeWeightService.ValidateGradeWeights(request.GradeWeights);

        if (validationResult?.ErrorMessage != null)
        {
            return new Result<Class>(ResultStatus.Invalid, validationResult.ErrorMessage);
        }

        foreach (var gradeWeight in classToUpdate.GradeWeights)
        {
            gradeWeight.Percent = request.GradeWeights.First(x => x.Type == gradeWeight.Type).Percent;
        }
        
        await this.unitOfWork.SaveChangesAsync();

        return new Result<Class>(classToUpdate);
    }

    private async Task<Result<Class>> UpdateStudentsFromClassAsync(int teacherId, IList<int> studentIds, Class classToUpdate)
    {
        var existingRelatedStudents = await this.unitOfWork.StudentRepository.FindMultipleAsync(x => studentIds.Any(s => s == x.Id) && x.TeacherId == teacherId, true);

        if (existingRelatedStudents.Count != studentIds.Count)
        {
            return new Result<Class>(ResultStatus.Invalid, "Some of the provided student IDs are not present database.");
        }

        // Todo: I am not sure if this will work. Reason: If we remove a student from the class, we also have to remove the related course/student data or?
        classToUpdate.Students = existingRelatedStudents;

        return new Result<Class>(classToUpdate);
    }
}
