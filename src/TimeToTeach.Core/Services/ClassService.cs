using System.ComponentModel.DataAnnotations;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;

namespace TimeToTeach.Core.Services;

public class ClassService : IClassService
{
    private readonly IUnitOfWork unitOfWork;
    private readonly IGradeWeightingService gradeWeightingService;

    public ClassService(IUnitOfWork unitOfWork, IGradeWeightingService gradeWeightingService)
    {
        this.unitOfWork = unitOfWork;
        this.gradeWeightingService = gradeWeightingService;
    }

    public async Task<Result<IList<Class>>> GetList(Guid teacherId)
    {
        var classes = await this.unitOfWork.ClassRepository.FindMultipleAsync(x => x.TeacherId == teacherId, true);

        return new Result<IList<Class>>(classes);
    }

    public async Task<Result<Class>> GetByNameAsync(string className, Guid teacherId)
    {
        var existingClass = await this.unitOfWork.ClassRepository.FindAsync(x => x.TeacherId == teacherId && x.Name == className, true);

        if (existingClass == null)
        {
            return new Result<Class>(ResultStatus.NotFound, $"Couldn't find a class with the name {className}");
        }

        return new Result<Class>(existingClass);
    }

    public async Task<Result<Class>> CreateAsync(string name, Guid teacherId, string subjectName, IList<GradeWeightingModel> gradeWeightings, IList<Guid> studentIds)
    {
        var existingSubject = await this.unitOfWork.SubjectRepository.FindAsync(x => x.Name == subjectName && x.TeacherId == teacherId, false);

        if (existingSubject == null)
        {
            return new Result<Class>(ResultStatus.NotFound, $"Subject with the name '{subjectName}' does not exist.");
        }

        if (await this.unitOfWork.ClassRepository.AnyAsync(x => x.Name == name && x.TeacherId == teacherId))
        {
            return new Result<Class>(ResultStatus.Conflict, "A class with the name already exists!");
        }

        var newClass = new Class
        {
            Name = name,
            Subjects = new List<Subject> { existingSubject },
            TeacherId = teacherId
        };

        var result = await this.UpdateStudentsFromClassAsync(teacherId, studentIds, newClass);

        if (!result.IsSuccess)
        {
            return result;
        }

        var validationResult = this.gradeWeightingService.ValidateGradeWeightings(gradeWeightings);

        if (validationResult != ValidationResult.Success)
        {
            return new Result<Class>(ResultStatus.Invalid, validationResult.ErrorMessage);
        }

        newClass.GradeWeightings = gradeWeightings.Select(x => new GradeWeighting
        {
            Percent = x.Percent,
            Type = x.Type
        }).ToList();
        
        await this.unitOfWork.ClassRepository.AddAsync(newClass);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Class>(newClass);
    }

    public async Task DeleteAsync(string name, Guid teacherId)
    {
        // Delete all grades that are related with this class
        await this.unitOfWork.GradeRepository.DeleteAsync(x => x.Class.Name == name);

        await this.unitOfWork.ClassRepository.DeleteAsync(x => x.Name == name && x.TeacherId == teacherId);

        await this.unitOfWork.SaveChangesAsync();
    }

    public async Task DeleteClassesAsync(IList<Class> classesToDelete)
    {
        var classNames = classesToDelete.Select(x => x.Name);

        await this.unitOfWork.GradeRepository.DeleteAsync(x => classNames.Contains(x.Class.Name));

        this.unitOfWork.ClassRepository.DeleteRange(classesToDelete);

        await this.unitOfWork.SaveChangesAsync();
    }

    public async Task<Result<IList<Student>>> GetStudentsFromClass(string className, Guid teacherId)
    {
        var requestedClass = await this.unitOfWork.ClassRepository.FindIncludeStudentsAndGradeWeightingsAsync(x => x.TeacherId == teacherId && x.Name == className, false);

        if (requestedClass == null)
        {
            return new Result<IList<Student>>(ResultStatus.NotFound, $"Couldn't find a class with the name {className}");
        }

        return new Result<IList<Student>>(requestedClass.Students);
    }

    public async Task<Result<Class>> UpdateClassAsync(UpdateClass request)
    {
        var classToUpdate = await this.unitOfWork.ClassRepository.FindIncludeStudentsAndGradeWeightingsAsync(x => x.Name == request.Name && x.TeacherId == request.TeacherId, false);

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
        
        var validationResult = this.gradeWeightingService.ValidateGradeWeightings(request.GradeWeightings);

        if (validationResult != ValidationResult.Success)
        {
            return new Result<Class>(ResultStatus.Invalid, validationResult.ErrorMessage);
        }

        foreach (var gradeWeight in classToUpdate.GradeWeightings)
        {
            gradeWeight.Percent = request.GradeWeightings.First(x => x.Type == gradeWeight.Type).Percent;
        }
        
        await this.unitOfWork.SaveChangesAsync();

        return new Result<Class>(classToUpdate);
    }

    private async Task<Result<Class>> UpdateStudentsFromClassAsync(Guid teacherId, IList<Guid> studentIds, Class classToUpdate)
    {
        var existingRelatedStudents = await this.unitOfWork.StudentRepository.FindMultipleAsync(x => studentIds.Any(s => s == x.Id) && x.TeacherId == teacherId, true);

        if (existingRelatedStudents.Count() != studentIds.Count())
        {
            return new Result<Class>(ResultStatus.Invalid, "Some of the provided student IDs are not present database.");
        }

        classToUpdate.Students = existingRelatedStudents;

        return new Result<Class>(classToUpdate);
    }
}
