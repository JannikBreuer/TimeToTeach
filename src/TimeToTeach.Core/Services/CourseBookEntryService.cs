using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.CourseBook;
using TimeToTeach.Core.Models.Homework;
using StudentAttendance = TimeToTeach.Core.Models.CourseBook.StudentAttendance;

namespace TimeToTeach.Core.Services;

public class CourseBookEntryService(IUnitOfWork unitOfWork) : ICourseBookEntryService
{
    private readonly IUnitOfWork unitOfWork = unitOfWork;

    /// <summary>
    /// Get all CourseBookEntries with a subset of properties to display them in the overview.
    /// </summary>
    /// <returns></returns>
    public async Task<List<CourseBookEntryInfo>> GetAllCourseBookEntriesAsync(Guid courseId)
    {
        // Todo: Maybe add check for teacher
        return await this.unitOfWork.CourseBookEntryRepository.GetAllFromCourseAsync(courseId);
    }

    public async Task<CourseBookEntryModel?> FindAsync(Guid teacherId, Guid courseBookEntryId)
    {
        var existingCourseBookEntry = await this.unitOfWork.CourseBookEntryRepository
            .FindIncludeHomeworksAndStudentAttendancesAsync(x => x.Course.TeacherId == teacherId && x.Id == courseBookEntryId, true);

        if (existingCourseBookEntry is null)
        {
            return null;
        }

        var dueHomeworksForCurrentCourseBookEntry =
            await this.unitOfWork.HomeworkRepository.GetDueHomeworks(existingCourseBookEntry.CourseId, existingCourseBookEntry.Hour, existingCourseBookEntry.Date);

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

        var dueHomeworks = await this.unitOfWork.HomeworkRepository.GetDueHomeworks(existingCourseBookEntry.CourseId, existingCourseBookEntry.Hour, existingCourseBookEntry.Date);

        // Todo: Check if save changes updates the values in the database
        var updateDueHomeworksResult = UpdateDueHomeworks(dueHomeworks, request.DueHomeworks);

        if (!updateDueHomeworksResult.IsSuccess)
        {
            return new Result<CourseBookEntryModel>(updateDueHomeworksResult.Status, updateDueHomeworksResult.ErrorMessage!);
        }

        existingCourseBookEntry.Title = request.Title;
        existingCourseBookEntry.Notes = request.Notes;

        var plannedHomeworksToRemove = existingCourseBookEntry.PlannedHomeworks.Where(x => request.PlannedHomeworks.Any(h => h.HomeworkId == x.Id)).ToList();

        // Remove homeworks which got deleted
        plannedHomeworksToRemove.ForEach(x => existingCourseBookEntry.PlannedHomeworks.Remove(x));

        // Update all planned homeworks
        foreach (var plannedHomework in existingCourseBookEntry.PlannedHomeworks)
        {
            var updatedPlannedHomework = request.PlannedHomeworks.Single(x => x.HomeworkId == plannedHomework.Id);

            plannedHomework.Title = updatedPlannedHomework.Title;
        }

        // add new planned homeworks
        var addHomeworkResult = await this.AddNewPlannedHomeworksAsync(request.TeacherId, existingCourseBookEntry, request.PlannedHomeworks);

        if (!addHomeworkResult.IsSuccess)
        {
            return new Result<CourseBookEntryModel>(addHomeworkResult.Status, addHomeworkResult.ErrorMessage!);
        }

        await this.unitOfWork.SaveChangesAsync();

        return new Result<CourseBookEntryModel>(this.MapCourseBookEntryToCourseBookEntryModel(existingCourseBookEntry, dueHomeworks));
    }

    public async Task DeleteAsync(Guid courseBookEntryId, Guid teacherId)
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

        // Todo: Add Absences

        var newCourseBookEntry = new CourseBookEntry
        {
            Hour = request.Hour,
            Date = request.Date,
            CourseId = request.CourseId,
            Notes = request.Notes,
            Title = request.Title
        };

        // We just add planned homeworks, because you cant see the dueHomeworks. You can only see dueHomeworks when you create a class book entry
        // When do we add the related students for the homework and what is the default status value? Done?
        await this.AddNewPlannedHomeworksAsync(request.TeacherId, newCourseBookEntry, request.PlannedHomeworks);

        var addedCourseBookEntry = await this.unitOfWork.CourseBookEntryRepository.AddAsync(newCourseBookEntry);

        await this.unitOfWork.SaveChangesAsync();

        var dueHomeworksForCurrentCourseBookEntry =
            await this.unitOfWork.HomeworkRepository.GetDueHomeworks(request.CourseId, request.Hour, request.Date);

        // Todo: Check if all values are getting returned to backend
        return new Result<CourseBookEntryModel>(this.MapCourseBookEntryToCourseBookEntryModel(addedCourseBookEntry, dueHomeworksForCurrentCourseBookEntry));
    }

    private static Result<List<Homework>> UpdateDueHomeworks(List<Homework> oldDueHomeworks, List<DueHomework> updatedDueHomeworks)
    {
        if (updatedDueHomeworks.Count != oldDueHomeworks.Count)
        {
            return new Result<List<Homework>>(ResultStatus.Invalid, "The updatedDueHomeworks count is not equal to the oldDueHomeworks count");
        }

        foreach (var updatedDueHomework in updatedDueHomeworks)
        {
            var relatedOldDueHomework = oldDueHomeworks.FirstOrDefault(x => x.Id == updatedDueHomework.HomeworkId);

            if (relatedOldDueHomework is null)
            {
                return new Result<List<Homework>>(ResultStatus.Invalid, $"Couldn't find a homework with the id '{updatedDueHomework.HomeworkId}'");
            }

            foreach (var studentHomeworkToUpdate in relatedOldDueHomework.StudentHomeworks)
            {
                var updatedStudentHomework = updatedDueHomework.StudentHomeworks.FirstOrDefault(x => x.StudentId == studentHomeworkToUpdate.StudentId);

                if (updatedStudentHomework is null)
                {
                    return new Result<List<Homework>>(ResultStatus.Invalid, $"Couldn't find a homework entry for the student with the id '{studentHomeworkToUpdate.Id}'");
                }

                studentHomeworkToUpdate.CompletionStatus = updatedStudentHomework.CompletionStatus;
            }
        }

        return new Result<List<Homework>>(oldDueHomeworks);
    }

    private Result UpdateStudentAttendance(CourseBookEntry courseBookEntry, List<StudentAttendance> updatedStudentAttendances)
    {
        foreach (var studentAttendance in courseBookEntry.StudentAttendances)
        {
            var updateStudentAttendance = updatedStudentAttendances.FirstOrDefault(s => s.StudentId == x.StudentId);

            if (updateStudentAttendance is null)
            {
                return Result.Invalid("Couldn't update student attendances because we couldn't find all related student attendances for the course book entry.");
            }

            studentAttendance.IsPresent = updateStudentAttendance.IsPresent;
        }

        return Result.Success();
    }

    private async Task<Result> AddStudentAttendancesAsync(CourseBookEntry courseBookEntry)
    {
            this.unitOfWork.StudentRepository.FindMultipleAsync(x => x.)
    }

    private async Task<Result> AddNewPlannedHomeworksAsync(Guid teacherId, CourseBookEntry courseBookEntry, List<PlannedHomeworks> newPlannedHomeworks)
    {
        if (newPlannedHomeworks.Count == 0)
        {
            courseBookEntry.PlannedHomeworks = new List<Homework>();
            return new Result();
        }

        var relatedCourse = await this.unitOfWork.CourseRepository.FindIncludeClassWithStudents(x => x.Id == courseBookEntry.CourseId && x.TeacherId == teacherId);

        if (relatedCourse is null)
        {
            return Result.Invalid($"Couldn't find the course with the id '{courseBookEntry.CourseId}'");
        }

        courseBookEntry.PlannedHomeworks.AddRange(newPlannedHomeworks.Select(x => new Homework
        {
            PlannedHour = x.Hour,
            PlannedDate = x.Date,
            Title = x.Title,
            StudentHomeworks = relatedCourse.Class.Students.Select(s => new StudentHomework
            {
                CompletionStatus = HomeworkCompletionStatus.Done,
                StudentId = s.Id
            }).ToList()
        }).ToList());

        return Result.Success();
    }

    private CourseBookEntryModel MapCourseBookEntryToCourseBookEntryModel(CourseBookEntry courseBookEntry, List<Homework> dueHomeworks)
    {
        return new CourseBookEntryModel
        (
            courseBookEntry.Id,
            courseBookEntry.Title,
            courseBookEntry.Notes,
            courseBookEntry.Hour,
            courseBookEntry.Date,
            (courseBookEntry.PlannedHomeworks.Count > 0
                ? courseBookEntry.PlannedHomeworks.Select(x => new PlannedHomeworks(x.Id, x.Title, x.PlannedDate, x.PlannedHour)).ToList()
                : new List<PlannedHomeworks>())!,
            dueHomeworks.Count > 0 ? dueHomeworks.Select(x => new DueHomework(x.Title, x.Id, x.StudentHomeworks.Select(
                    sh => new StudentHomeworkModel(sh.StudentId, sh.CompletionStatus)
                ).ToList()! 
            )).ToList() : new List<DueHomework>(),
            courseBookEntry.StudentAttendances.Count > 0 ? courseBookEntry.StudentAttendances.Select(x => new StudentAttendance(x.StudentId, x.IsPresent)).ToList() : new List<StudentAttendance>()
        );
    }
}
