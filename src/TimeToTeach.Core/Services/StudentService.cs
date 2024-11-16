using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Student;

namespace TimeToTeach.Core.Services;

public class StudentService : IStudentService
{
    private readonly IUnitOfWork unitOfWork;

    public StudentService(IUnitOfWork unitOfWork)
    {
        this.unitOfWork = unitOfWork;
    }

    public async Task<Result<Student>> CreateStudentAsync(CreateStudent request)
    {
        var newStudent = new Student
        {
            FirstName = request.FirstName,
            LastName = request.LastName,
            TeacherId = request.TeacherId,
        };

        if(request.ClassNames.Count != 0)
        {
            newStudent.Classes = (await this.unitOfWork.ClassRepository
                .FindMultipleAsync(x => x.TeacherId == request.TeacherId && request.ClassNames.Contains(x.Name), true));
        }

        var student = await this.unitOfWork.StudentRepository.AddAsync(newStudent);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Student>(student);
    }

    // Todo: Return feedback in result (maybe updated / added students)
    public async Task<Result> ImportStudents(ImportStudents request)
    {
        var distinctStudents = request.Students.DistinctBy(x => new { x.FirstName, x.LastName}).ToList();

        var classes = await this.unitOfWork.ClassRepository
          .FindMultipleAsync(x => request.ClassNames.Contains(x.Name), false);

        var existingStudents = (await this.unitOfWork.StudentRepository.FindMultipleIncludeClassesAsync(x => x.TeacherId == request.TeacherId, false))
            .Where(x => distinctStudents.Any(y => y.FirstName == x.FirstName && y.LastName == x.LastName)).ToList();

        var notExistingStudents = distinctStudents.Where(x => !existingStudents.Any(y => y.FirstName == x.FirstName && y.LastName == x.LastName)).ToList();

        existingStudents.ForEach(x =>
        {
            // Add students to the classes
            var classesToAdd = classes.Where(c => x.Classes.All(ec => ec.Name != c.Name));

            x.Classes.AddRange(classesToAdd);
        });

        var newStudents = notExistingStudents.Select(x => new Student
        {
            FirstName = x.FirstName,
            LastName = x.LastName,
            TeacherId = request.TeacherId,
            Classes = classes
        }).ToList();

        await this.unitOfWork.StudentRepository.AddRangeAsync(newStudents);

        await this.unitOfWork.SaveChangesAsync();

        return Result.Success();
    }

    public async Task<Result<Student>> UpdateStudentAsync(UpdateStudent request)
    {
        var studentToEdit = await this.unitOfWork.StudentRepository.FindIncludeClassesAsync(x => x.TeacherId == request.TeacherId && x.Id == request.StudentId, false);

        if (studentToEdit == null)
        {
            return new Result<Student>(ResultStatus.NotFound, $"The student with the id '{request.StudentId}' does not exists");
        }

        var classesToAdd = await this.unitOfWork.ClassRepository
            .FindMultipleAsync(x => request.ClassNames.Contains(x.Name), false);

        studentToEdit.Classes = classesToAdd.ToList();

        studentToEdit.FirstName = request.FirstName;

        studentToEdit.LastName = request.LastName;

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Student>(studentToEdit);
    }

    public async Task<Result<Student>> GetStudentAsync(int id, int teacherId)
    {
        var student = await this.unitOfWork.StudentRepository.FindAsync(x => x.Id == id && x.TeacherId == teacherId, true);

        if (student is null)
        {
            return new Result<Student>(ResultStatus.NotFound, "Couldn't find the student");
        }

        return new Result<Student>(student);
    }
    
    public async Task<IList<Student>> GetListIncludeClassesAsync(int teacherId)
    {
        return await this.unitOfWork.StudentRepository.FindMultipleIncludeClassesAsync(x => x.TeacherId == teacherId, true);
    }

    public async Task DeleteAsync(int studentId, int teacherId)
    {
        var existingStudent =
            await this.unitOfWork.StudentRepository.FindAsync(x => x.Id == studentId && x.TeacherId == teacherId, false);

        if (existingStudent == null)
        {
            return;
        }
        
        await this.unitOfWork.GradeRepository.DeleteWhereAsync(x => x.StudentId == studentId);

        this.unitOfWork.StudentRepository.Delete(existingStudent);
        
        await this.unitOfWork.SaveChangesAsync();
    }

    public async Task<Result> DeleteRangeAsync(List<int> studentIds, int teacherId)
    {
        var studentsToDelete = await this.unitOfWork.StudentRepository
            .FindMultipleAsync(x => x.TeacherId == teacherId && studentIds.Contains(x.Id), true);

        if (studentsToDelete.Count < studentIds.Count)
        {
            return Result.Invalid("An error has occurred. Not all students that should be deleted exist");
        }

        this.unitOfWork.StudentRepository.DeleteRange(studentsToDelete);

        await this.unitOfWork.GradeRepository.DeleteWhereAsync(x => studentIds.Contains(x.StudentId));
        
        await this.unitOfWork.SaveChangesAsync();

        return Result.Success();
    }

    public async Task<Result<Dictionary<StudentAttendanceStatus, int>>> GetAttendanceStatisticAsync(int studentId, int courseId, int teacherId, DateOnly from, DateOnly to)
    {
        var result = await this.GetStudentAsync(studentId, teacherId);

        if (!result.IsSuccess)
        {
            return new Result<Dictionary<StudentAttendanceStatus, int>>(result.Status, result.ErrorMessage!);
        }
        
        return new Result<Dictionary<StudentAttendanceStatus, int>>(await this.unitOfWork.StudentAttendanceRepository.GetCourseAttendanceStatisticAsync(studentId, courseId, from, to));
    }

    public async Task<Result<Student>> AddClassToStudentAsync(string className, int studentId, int teacherId)
    {
        var studentToUpdate = await this.unitOfWork.StudentRepository.FindIncludeClassesAsync(x => x.Id == studentId && x.TeacherId == teacherId, false);

        if (studentToUpdate == null)
        {
            return new Result<Student>(ResultStatus.NotFound, $"The student with the id '{studentId}' could not be found.");
        }

        var classToAdd = await this.unitOfWork.ClassRepository
            .FindAsync(x => x.Name == className && x.TeacherId == teacherId, true);

        if (classToAdd == null)
        {
            return new Result<Student>(ResultStatus.NotFound, $"The class with the name '{className} could not be found'.");
        }

        if (studentToUpdate.Classes.Contains(classToAdd))
        {
            return new Result<Student>(ResultStatus.Conflict, $"The student with the id '{studentId}' already contains the class {className}'.");
        }

        studentToUpdate.Classes.Add(classToAdd);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Student>(studentToUpdate);
    }

    public async Task<Result<Student>> RemoveClassFromStudentAsync(string className, int studentId, int teacherId)
    {
        var studentToUpdate = await this.unitOfWork.StudentRepository.FindIncludeClassesAsync(x => x.Id == studentId && x.TeacherId == teacherId, false);

        if (studentToUpdate == null)
        {
            return new Result<Student>(ResultStatus.NotFound,
                $"The student with the id '{studentId}' could not be found.");
        }

        var classToDelete = studentToUpdate.Classes.FirstOrDefault(x => x.Name == className);

        if (classToDelete == null)
        {
            return new Result<Student>(ResultStatus.NotFound,
                $"The class with the name '{className}' could not be found.");
        }

        studentToUpdate.Classes.Remove(classToDelete);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<Student>(studentToUpdate);
    }
}
