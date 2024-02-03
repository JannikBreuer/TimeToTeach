using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Homework;

namespace TimeToTeach.Core.Services
{
    public class HomeworkService(IUnitOfWork unitOfWork) : IHomeworkService
    {
        private readonly IUnitOfWork unitOfWork = unitOfWork;


        public async Task<List<DueHomework>> GetDueHomeworksAsync(int courseId, DateOnly date, int hour, bool asNoTracking)
        {
            var dueHomeworks = await this.unitOfWork.HomeworkRepository.GetDueHomeworksAsync(courseId,hour, date, asNoTracking);

            return MapHomeworksToDueHomeworks(dueHomeworks);
        }

        public async Task<Result<Dictionary<HomeworkCompletionStatus, int>>> GetHomeworkStatisticAsync(int teacherId, int studentId, int courseId, DateOnly from, DateOnly to)
        {
            var student = await this.unitOfWork.StudentRepository.FindAsync(x => x.Id == studentId && x.TeacherId == teacherId, true);

            if (student == null)
            {
                return new Result<Dictionary<HomeworkCompletionStatus, int>>(ResultStatus.NotFound,
                    "Couldn't find the student");
            }

            var studentHomeworkStatistic = await this.unitOfWork.StudentHomeworkRepository.GetStudentHomeworkStatistic(studentId, teacherId, from, to);
            
            return new Result<Dictionary<HomeworkCompletionStatus, int>>(studentHomeworkStatistic);
        }

        public static List<DueHomework> MapHomeworksToDueHomeworks(List<Homework> dueHomeworks)
        {
            return dueHomeworks.Select(x => new DueHomework(x.Title, x.Id, x.StudentHomeworks.Select(
                        sh => new StudentHomeworkModel(sh.StudentId, sh.CompletionStatus)
                    ).ToList(), x.HomeworkFiles.Select(hf => new Models.Homework.HomeworkFile(hf.Id, hf.FileUrl, hf.FileName)).ToList()
                )).ToList();
        }

        public static Result<List<Homework>> UpdateDueHomeworks(List<Homework> oldDueHomeworks, List<DueHomework> updatedDueHomeworks)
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
    }
}
