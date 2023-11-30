using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.CourseBook;

namespace TimeToTeach.Core.Services;

public class CourseBookEntryService(IUnitOfWork unitOfWork) : ICourseBookEntryService
{
    private readonly IUnitOfWork unitOfWork = unitOfWork;

    public async Task<CourseBookEntryModel?> FindAsync(Guid teacherId, Guid courseId, int hour, DateOnly date)
    {
        var existingCourseBookEntry = await this.unitOfWork.CourseBookEntryRepository
            .FindIncludeHomeworksAndStudentAttendancesAsync(x => x.CourseId == courseId && x.Course.TeacherId == teacherId && x.Hour == hour && x.Date == date, true);

        if (existingCourseBookEntry is null)
        {
            return null;
        }

        var dueHomeworksForCurrentCourseBookEntry =
            await this.unitOfWork.HomeworkRepository.FindMultipleIncludeStudentHomeworkAsync(x => x.CourseBookEntry.CourseId == courseId && x.PlannedHour == hour && x.PlannedDate == date, true);

        return this.MapCourseBookEntryToCourseBookEntryModel(existingCourseBookEntry, dueHomeworksForCurrentCourseBookEntry);
    }

    public async Task<Result<CourseBookEntryModel>> UpdateAsync(UpdateCourseBookEntry request)
    {
        var existingCourseBookEntry = await this.unitOfWork.CourseBookEntryRepository
            .FindIncludeHomeworksAndStudentAttendancesAsync(x => x.Course.TeacherId == request.TeacherId && x.Id == request.CourseBookEntryId, false);

        if (existingCourseBookEntry is null)
        {
            return new Result<CourseBookEntryModel>(ResultStatus.NotFound, $"The class book entry with the id '{request.CourseBookEntryId}' does not exists");
        }

        existingCourseBookEntry.Title = request.Title;
        existingCourseBookEntry.Notes = request.Notes;
        
        // Todo: Check if new Homeworks got added or deleted or updated. Its some stuff todo
        
        await this.unitOfWork.SaveChangesAsync();

        return new Result<CourseBookEntryModel>(this.MapCourseBookEntryToCourseBookEntryModel());
    }

    public async Task DeleteAsync(Guid courseBookEntryId, Guid teacherId)
    {
        await this.unitOfWork.CourseBookEntryRepository.DeleteWhereAsync(x => x.Id == courseBookEntryId && x.Course.TeacherId == teacherId);

        // Todo: Maybe delete homeworks which where created in this class book entry. Not sure 
        // whats the best way.
        
        await this.unitOfWork.SaveChangesAsync();
    }

    public async Task<Result<CourseBookEntryModel>> CreateAsync(CreateCourseBookEntry request)
    {
        var existingCourseBookEntry = await this.unitOfWork.CourseBookEntryRepository.FindAsync(x => x.CourseId == request.CourseId && x.Hour == request.Hour && x.Date == request.Date, true);

        var studentsFromClass = await this.unitOfWork.CourseRepositor
        
        if (existingCourseBookEntry is not null)
        {
            return new Result<CourseBookEntryModel>(ResultStatus.Conflict, $"A CourseBookEntry for the Date '{request.Date}' and the hour '{request.Hour}' already exists");
        }

        // Todo: Add Absences
        
        var newCourseBookEntry = new CourseBookEntry
        {
            Hour = request.Hour,
            Date = request.Date,
            CourseId = request.CourseId,
            Notes = request.Notes,
            Title = request.Title,
        };
        
        // We just add planned homeworks, because you cant see the dueHomeworks. You can only see dueHomeworks when you create a class book entry
        // When do we add the related students for the homework and what is the default status value? Done?
        newCourseBookEntry.PlannedHomeworks = request.PlannedHomeworks.Select(x => new Homework
        {
            PlannedHour = x.Hour,
            PlannedDate = x.Date,
            Title = x.Title,
            
        }).ToList();

        var addedCourseBookEntry = await this.unitOfWork.CourseBookEntryRepository.AddAsync(newCourseBookEntry);
        
        await this.unitOfWork.SaveChangesAsync();
        
        var dueHomeworksForCurrentCourseBookEntry =
            await this.unitOfWork.HomeworkRepository.FindMultipleIncludeStudentHomeworkAsync(x => x.CourseBookEntry.CourseId == request.CourseId && x.PlannedHour == request.Hour && x.PlannedDate == request.Date, true);

        return new Result<CourseBookEntryModel>(this.MapCourseBookEntryToCourseBookEntryModel(addedCourseBookEntry, dueHomeworksForCurrentCourseBookEntry));
    }

    private CourseBookEntryModel MapCourseBookEntryToCourseBookEntryModel(CourseBookEntry courseBookEntry, List<Homework> dueHomeworks)
    {
        return new CourseBookEntryModel
        (
            courseBookEntry.Title,
            courseBookEntry.Notes,
            courseBookEntry.Hour,
            courseBookEntry.Date,
            courseBookEntry.PlannedHomeworks.Select(x => new PlannedHomeworks(x.Title, x.PlannedDate, x.PlannedHour)).ToList(),
            dueHomeworks.Select(x => new DueHomework(x.Title, x.StudentHomeworks.Select(
                    sh => new StudentHomeworkModel(sh.StudentId, sh.CompletionStatus)
                ).ToList()
            )).ToList()
        );
    }
}
