using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.CourseBook;
using TimeToTeach.Core.Models.Homework;

namespace TimeToTeach.Core.Services;

public class CourseBookEntryService(IUnitOfWork unitOfWork, IHomeworkService homeworkService) : ICourseBookEntryService
{
    private readonly IUnitOfWork unitOfWork = unitOfWork;

    private readonly IHomeworkService homeworkService = homeworkService;

    /// <summary>
    /// Get all CourseBookEntries with a subset of properties to display them in the overview.
    /// </summary>
    /// <returns></returns>
    public async Task<List<CourseBookEntryInfo>> GetAllCourseBookEntriesAsync(int courseId, int teacherId)
    {
        // Todo: Maybe add check for teacher
        return await this.unitOfWork.CourseBookEntryRepository.GetAllFromCourseAsync(courseId, teacherId);
    }

    public async Task<CourseBookEntryModel?> FindAsync(int teacherId, int courseBookEntryId)
    {
        var existingCourseBookEntry = await this.unitOfWork.CourseBookEntryRepository
            .FindIncludeHomeworksAndStudentAttendancesAsync(x => x.Course.TeacherId == teacherId && x.Id == courseBookEntryId, true);

        if (existingCourseBookEntry is null)
        {
            return null;
        }

        return MapCourseBookEntryToCourseBookEntryModel(existingCourseBookEntry, await this.homeworkService.GetDueHomeworksAsync(existingCourseBookEntry.CourseId, existingCourseBookEntry.Date, existingCourseBookEntry.Hour, true));
    }

    public async Task<Result<CourseBookEntryModel>> UpdateAsync(UpdateCourseBookEntry request)
    {
        var existingCourseBookEntry = await this.unitOfWork.CourseBookEntryRepository
            .FindIncludeHomeworksAndStudentAttendancesAsync(x => x.Course.TeacherId == request.TeacherId && x.Id == request.CourseBookEntryId, false);

        if (existingCourseBookEntry is null)
        {
            return new Result<CourseBookEntryModel>(ResultStatus.NotFound, $"The class book entry with the id '{request.CourseBookEntryId}' does not exists");
        }

        var dueHomeworks = await this.unitOfWork.HomeworkRepository.GetDueHomeworksAsync(existingCourseBookEntry.CourseId, existingCourseBookEntry.Hour, existingCourseBookEntry.Date, false);

        var updateDueHomeworksResult = HomeworkService.UpdateDueHomeworks(dueHomeworks, request.DueHomeworks);

        if (!updateDueHomeworksResult.IsSuccess)
        {
            return new Result<CourseBookEntryModel>(updateDueHomeworksResult.Status, updateDueHomeworksResult.ErrorMessage!);
        }

        var updateStudentAttendanceResult = UpdateStudentAttendance(existingCourseBookEntry, request.StudentAttendances);

        if (!updateStudentAttendanceResult.IsSuccess)
        {
            return new Result<CourseBookEntryModel>(updateStudentAttendanceResult.Status, updateStudentAttendanceResult.ErrorMessage!);
        }
        
        existingCourseBookEntry.Title = request.Title;
        existingCourseBookEntry.Notes = request.Notes;

        var plannedHomeworksToRemove = existingCourseBookEntry.PlannedHomeworks.Where(x => request.PlannedHomeworks.All(h => h.HomeworkId != x.Id)).ToList();

        // Remove homeworks which got deleted
        plannedHomeworksToRemove.ForEach(x => existingCourseBookEntry.PlannedHomeworks.Remove(x));

        // Update all planned homeworks
        foreach (var plannedHomework in existingCourseBookEntry.PlannedHomeworks)
        {
            var updatedPlannedHomework = request.PlannedHomeworks.Single(x => x.HomeworkId == plannedHomework.Id);

            plannedHomework.Title = updatedPlannedHomework.Title;
            plannedHomework.PlannedDate = updatedPlannedHomework.Date;
            plannedHomework.PlannedHour = updatedPlannedHomework.Hour;
        }

        var relatedCourse = await this.unitOfWork.CourseRepository.FindIncludeClassWithStudents(x => x.Id == existingCourseBookEntry.CourseId && x.TeacherId == request.TeacherId);

        if (relatedCourse == null)
        {
            return new Result<CourseBookEntryModel>(ResultStatus.Invalid, $"Couldn't find the related course with the id '{existingCourseBookEntry.CourseId}'");
        }

        // add new planned homeworks
        AddNewPlannedHomeworksAsync(existingCourseBookEntry, request.NewPlannedHomeworks, relatedCourse);

        await this.unitOfWork.SaveChangesAsync();

        return new Result<CourseBookEntryModel>(MapCourseBookEntryToCourseBookEntryModel(existingCourseBookEntry, HomeworkService.MapHomeworksToDueHomeworks(dueHomeworks)));
    }

    public async Task DeleteAsync(int courseBookEntryId, int teacherId)
    {
        await this.unitOfWork.CourseBookEntryRepository.DeleteWhereAsync(x => x.Id == courseBookEntryId && x.Course.TeacherId == teacherId);

        // Todo: Delete homeworks which where created in this class book entry. Should happen automatically. Todo: Check this

        await this.unitOfWork.SaveChangesAsync();
    }

    public async Task<Result<CourseBookEntryModel>> CreateAsync(CreateCourseBookEntry request)
    {
        var existingCourseBookEntry =
            await this.unitOfWork.CourseBookEntryRepository.FindAsync(x => x.CourseId == request.CourseId && x.Hour == request.Hour && x.Date == request.Date, true);

        if (existingCourseBookEntry is not null)
        {
            return new Result<CourseBookEntryModel>(ResultStatus.Conflict, $"A CourseBookEntry for the Date '{request.Date}' and the hour '{request.Hour}' already exists");
        }

        var relatedCourse = await this.unitOfWork.CourseRepository.FindIncludeClassWithStudents(x => x.Id == request.CourseId && x.TeacherId == request.TeacherId);

        if (relatedCourse is null)
        {
            return new Result<CourseBookEntryModel>(ResultStatus.Invalid, $"Couldn't find the course with the id '{request.CourseId}'");
        }

        var newCourseBookEntry = new CourseBookEntry
        {
            Hour = request.Hour,
            Date = request.Date,
            CourseId = request.CourseId,
            Notes = request.Notes,
            Title = request.Title
        };

        AddNewPlannedHomeworksAsync(newCourseBookEntry, request.PlannedHomeworks, relatedCourse);

        AddStudentAttendances(relatedCourse, newCourseBookEntry, request.StudentAttendances);
        
        var addedCourseBookEntry = await this.unitOfWork.CourseBookEntryRepository.AddAsync(newCourseBookEntry);

        var dueHomeworksForCurrentCourseBookEntry =
            await this.unitOfWork.HomeworkRepository.GetDueHomeworksAsync(request.CourseId, request.Hour, request.Date, false);

        HomeworkService.UpdateDueHomeworks(dueHomeworksForCurrentCourseBookEntry, request.DueHomeworks);
            
        await this.unitOfWork.SaveChangesAsync();
            
        return new Result<CourseBookEntryModel>(MapCourseBookEntryToCourseBookEntryModel(addedCourseBookEntry, HomeworkService.MapHomeworksToDueHomeworks(dueHomeworksForCurrentCourseBookEntry)));
    }

    private static Result UpdateStudentAttendance(CourseBookEntry courseBookEntry, List<Models.CourseBook.StudentAttendance> updatedStudentAttendances)
    {
        foreach (var studentAttendance in courseBookEntry.StudentAttendances)
        {
            var updateStudentAttendance = updatedStudentAttendances.FirstOrDefault(s => s.StudentId == studentAttendance.StudentId);

            if (updateStudentAttendance is null)
            {
                return Result.Invalid("Couldn't update student attendances because we couldn't find all related student attendances for the course book entry.");
            }

            studentAttendance.Status = updateStudentAttendance.Status;
        }

        return Result.Success();
    }

    private static void AddStudentAttendances(Course course, CourseBookEntry courseBookEntry, List<Models.CourseBook.StudentAttendance> studentAttendances)
    {
        courseBookEntry.StudentAttendances = new List<Entities.StudentAttendance>();
        
        foreach (var student in course.Class.Students)
        {
            // Todo: Check if student exist in list
            var studentAttendance = studentAttendances.First(x => x.StudentId == student.Id);
            
            courseBookEntry.StudentAttendances.Add(new Entities.StudentAttendance
            {
                Status = studentAttendance.Status,
                StudentId = student.Id
            });
        }
    }

    private static void AddNewPlannedHomeworksAsync(CourseBookEntry courseBookEntry, List<NewPlannedHomework> newPlannedHomeworks, Course course)
    {
        if (newPlannedHomeworks.Count == 0)
        {
            return;
        }
        
        // Todo: Upload Files to blob storage
        
        // If one fails just interrupt the saving process. We dont care if some files are in the blob storage. But we dont want to save the stuff in the database.
        
        

        courseBookEntry.PlannedHomeworks.AddRange(newPlannedHomeworks.Select(x => new Homework
        {
            HomeworkFiles = x.Files.Select(x)
            PlannedHour = x.Hour,
            PlannedDate = x.Date,
            Title = x.Title,
            StudentHomeworks = course.Class.Students.Select(s => new StudentHomework
            {
                CompletionStatus = HomeworkCompletionStatus.Done,
                StudentId = s.Id
            }).ToList()
        }).ToList());
    }

    private static CourseBookEntryModel MapCourseBookEntryToCourseBookEntryModel(CourseBookEntry courseBookEntry, List<DueHomework> dueHomeworks)
    {
        return new CourseBookEntryModel
        (
            courseBookEntry.Id,
            courseBookEntry.Title,
            courseBookEntry.Notes,
            courseBookEntry.Hour,
            courseBookEntry.Date, 
            courseBookEntry.PlannedHomeworks
                .Select(x => new PlannedHomework(x.Id, x.Title, x.PlannedDate, x.PlannedHour, x.HomeworkFiles.Select(h => new Models.Homework.HomeworkFile(h.Id, h.FileUrl, h.FileName)).ToList())).ToList(),
            dueHomeworks,
            courseBookEntry.StudentAttendances.Select(x => new Models.CourseBook.StudentAttendance(x.StudentId, x.Status)).ToList()
        );
    }
}
