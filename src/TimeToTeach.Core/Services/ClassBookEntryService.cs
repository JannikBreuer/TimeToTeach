using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.ClassBook;

namespace TimeToTeach.Core.Services;

public class ClassBookEntryService(IUnitOfWork unitOfWork) : IClassBookEntryService
{
    private readonly IUnitOfWork unitOfWork = unitOfWork;

    public async Task<ClassBookEntryModel?> FindAsync(Guid teacherId, Guid courseId, int hour, DateOnly date)
    {
        var existingClassBookEntry = await this.unitOfWork.ClassBookEntryRepository
            .FindIncludeHomeworksAndStudentAttendancesAsync(x => x.CourseId == courseId && x.Course.TeacherId == teacherId && x.Hour == hour && x.Date == date, true);

        if (existingClassBookEntry is null)
        {
            return null;
        }

        var dueHomeworksForCurrentClassBookEntry =
            await this.unitOfWork.HomeworkRepository.FindMultipleIncludeStudentHomeworkAsync(x => x.ClassBookEntry.CourseId == courseId && x.PlannedHour == hour && x.PlannedDate == date, true);

        return this.MapClassBookEntryToClassBookEntryModel(existingClassBookEntry, dueHomeworksForCurrentClassBookEntry);
    }

    public async Task<Result<ClassBookEntryModel>> UpdateAsync(UpdateClassBookEntry request)
    {
        var existingClassBookEntry = await this.unitOfWork.ClassBookEntryRepository
            .FindIncludeHomeworksAndStudentAttendancesAsync(x => x.Course.TeacherId == request.TeacherId && x.Id == request.ClassBookEntryId, false);

        if (existingClassBookEntry is null)
        {
            return new Result<ClassBookEntryModel>(ResultStatus.NotFound, $"The class book entry with the id '{request.ClassBookEntryId}' does not exists");
        }

        existingClassBookEntry.Title = request.Title;
        existingClassBookEntry.Notes = request.Notes;
        
        // Todo: Check if new Homeworks got added or deleted or updated. Its some stuff todo
        
        await this.unitOfWork.SaveChangesAsync();

        return new Result<ClassBookEntryModel>(this.MapClassBookEntryToClassBookEntryModel());
    }

    public async Task DeleteAsync(Guid classBookEntryId, Guid teacherId)
    {
        await this.unitOfWork.ClassBookEntryRepository.DeleteWhereAsync(x => x.Id == classBookEntryId && x.Course.TeacherId == teacherId);

        // Todo: Maybe delete homeworks which where created in this class book entry. Not sure 
        // whats the best way.
        
        await this.unitOfWork.SaveChangesAsync();
    }

    public async Task<Result<ClassBookEntryModel>> CreateAsync(CreateClassBookEntry request)
    {
        var existingClassBookEntry = await this.unitOfWork.ClassBookEntryRepository.FindAsync(x => x.CourseId == request.CourseId && x.Hour == request.Hour && x.Date == request.Date, true);

        if (existingClassBookEntry is not null)
        {
            return new Result<ClassBookEntryModel>(ResultStatus.Conflict, $"A ClassBookEntry for the Date '{request.Date}' and the hour '{request.Hour}' already exists");
        }

        // Todo: Create Homework + Absences
        
        var newClassBookEntry = new ClassBookEntry
        {
            Hour = request.Hour,
            Date = request.Date,
            CourseId = request.CourseId,
            Notes = request.Notes,
            Title = request.Title,
        };
        
        // When do we add the related students for the homework and what is the default status value? Done?
        newClassBookEntry.PlannedHomeworks = request.PlannedHomeworks.Select(x => new Homework
        {
            PlannedHour = x.Hour,
            PlannedDate = x.Date,
            Title = x.Title,
        }).ToList();

        var addedClassBookEntry = await this.unitOfWork.ClassBookEntryRepository.AddAsync(newClassBookEntry);
        
        await this.unitOfWork.SaveChangesAsync();
        
        var dueHomeworksForCurrentClassBookEntry =
            await this.unitOfWork.HomeworkRepository.FindMultipleIncludeStudentHomeworkAsync(x => x.ClassBookEntry.CourseId == request.CourseId && x.PlannedHour == request.Hour && x.PlannedDate == request.Date, true);

        return new Result<ClassBookEntryModel>(this.MapClassBookEntryToClassBookEntryModel(addedClassBookEntry, dueHomeworksForCurrentClassBookEntry));
    }

    private ClassBookEntryModel MapClassBookEntryToClassBookEntryModel(ClassBookEntry classBookEntry, List<Homework> dueHomeworks)
    {
        return new ClassBookEntryModel
        (
            classBookEntry.Title,
            classBookEntry.Notes,
            classBookEntry.Hour,
            classBookEntry.Date,
            classBookEntry.PlannedHomeworks.Select(x => new PlannedHomeworks(x.Title, x.PlannedDate, x.PlannedHour)).ToList(),
            dueHomeworks.Select(x => new DueHomework(x.Title, x.StudentHomeworks.Select(
                    sh => new StudentHomeworkModel(sh.StudentId, sh.CompletionStatus)
                ).ToList()
            )).ToList()
        );
    }
}
