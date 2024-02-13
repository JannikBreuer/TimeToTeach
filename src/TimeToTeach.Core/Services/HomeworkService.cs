using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Interfaces;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.Core.Interfaces.Storage;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Homework;
using TimeToTeach.Core.Models.Storage;

namespace TimeToTeach.Core.Services
{
    public class HomeworkService(IUnitOfWork unitOfWork, IStorageService storageService) : IHomeworkService
    {
        public IStorageService StorageService { get; } = storageService;
        private readonly IUnitOfWork unitOfWork = unitOfWork;


        public async Task<List<DueHomework>> GetDueHomeworksAsync(int courseId, DateOnly date, int hour,
            bool asNoTracking)
        {
            var dueHomeworks =
                await this.unitOfWork.HomeworkRepository.GetDueHomeworksAsync(courseId, hour, date, asNoTracking);

            return MapHomeworksToDueHomeworks(dueHomeworks);
        }

        public async Task<List<Homework>> UpdateHomeworkListAsync(Course course, int teacherId, List<Homework> existingHomeworks,
            List<UpdatedPlannedHomework> updatedHomeworks,
            List<NewPlannedHomework> newPlannedHomeworks)
        {
            var plannedHomeworksToRemove =
                existingHomeworks.Where(x => updatedHomeworks.All(h => h.HomeworkId != x.Id)).ToList();

            // Remove homeworks which got deleted
            plannedHomeworksToRemove.ForEach(x => existingHomeworks.Remove(x));

            var homeworkFilesToRemove =
                plannedHomeworksToRemove.SelectMany(x => x.HomeworkFiles).ToList();

            // Update all planned homeworks
            foreach (var plannedHomework in existingHomeworks)
            {
                var updatedPlannedHomework = updatedHomeworks.Single(x => x.HomeworkId == plannedHomework.Id);

                plannedHomework.Title = updatedPlannedHomework.Title;
                plannedHomework.PlannedDate = updatedPlannedHomework.PlannedDate;
                plannedHomework.PlannedHour = updatedPlannedHomework.PlannedHour;

                homeworkFilesToRemove.AddRange(plannedHomework.HomeworkFiles.Where(x => updatedPlannedHomework.Files.All(f => x.Id != f.Id)));

                // Add new files from existing homeworks
                if (updatedPlannedHomework.NewFiles != null && updatedPlannedHomework.NewFiles.Count != 0)
                {
                    var fileUploadResults = await this.StorageService.UploadFilesAsync(GetHomeworkContainerName(teacherId), updatedPlannedHomework.NewFiles);
                    
                    plannedHomework.HomeworkFiles.AddRange(GetHomeworkFiles(fileUploadResults));
                }
            }

            // Flag all homeworkFiles which should be removed via a job run
            foreach (var homeworkFileToRemove in homeworkFilesToRemove)
            {
                homeworkFileToRemove.Delete = true;
                homeworkFileToRemove.HomeworkId = null;
            }

            // Add new Homeworks:
            existingHomeworks.AddRange(await CreateNewPlannedHomeworksAsync(newPlannedHomeworks, course, teacherId));

            return existingHomeworks;
        }

        /// <summary>
        /// Creates new planned homework entities but doesn't save them database. It already uploads the files from the new homeworks.
        /// </summary>
        /// <param name="newPlannedHomeworks">The new planned homeworks which should be created</param>
        /// <param name="course">Course for which the homeworks should be created</param>
        /// <param name="teacherId">The corresponding teacher</param>
        /// <returns>The new created homeworks</returns>
        public async Task<List<Homework>> CreateNewPlannedHomeworksAsync(List<NewPlannedHomework> newPlannedHomeworks,
            Course course, int teacherId)
        {
            if (newPlannedHomeworks.Count == 0)
            {
                return [];
            }
            
            var newHomeworks = new List<Homework>();
            
            foreach (var newPlannedHomework in newPlannedHomeworks)
            {
                var newHomework = new Homework
                {
                    PlannedHour = newPlannedHomework.Hour,
                    PlannedDate = newPlannedHomework.Date,
                    Title = newPlannedHomework.Title,
                    StudentHomeworks = course.Class.Students.Select(s => new StudentHomework
                    {
                        CompletionStatus = HomeworkCompletionStatus.NotDone,
                        StudentId = s.Id
                    }).ToList()
                };

                var fileUploadResults = await this.StorageService.UploadFilesAsync(GetHomeworkContainerName(teacherId), newPlannedHomework.Files);

                // If one fails just interrupt the saving process. We dont care if some files are in the blob storage. But we dont want to save the stuff in the database.
                newHomework.HomeworkFiles = GetHomeworkFiles(fileUploadResults);
                newHomeworks.Add(newHomework);
            }

            return newHomeworks;
        }

        public async Task<Result<Dictionary<HomeworkCompletionStatus, int>>> GetHomeworkStatisticAsync(int teacherId,
            int studentId, int courseId, DateOnly from, DateOnly to)
        {
            var student =
                await this.unitOfWork.StudentRepository.FindAsync(x => x.Id == studentId && x.TeacherId == teacherId,
                    true);

            if (student == null)
            {
                return new Result<Dictionary<HomeworkCompletionStatus, int>>(ResultStatus.NotFound,
                    "Couldn't find the student");
            }

            var studentHomeworkStatistic =
                await this.unitOfWork.StudentHomeworkRepository.GetStudentHomeworkStatistic(studentId, teacherId, from,
                    to);

            return new Result<Dictionary<HomeworkCompletionStatus, int>>(studentHomeworkStatistic);
        }

        public static List<DueHomework> MapHomeworksToDueHomeworks(List<Homework> dueHomeworks)
        {
            return dueHomeworks.Select(x => new DueHomework(x.Title, x.Id, x.StudentHomeworks.Select(
                    sh => new StudentHomeworkModel(sh.StudentId, sh.CompletionStatus)
                ).ToList(),
                x.HomeworkFiles.Select(hf => new Models.Homework.HomeworkFile(hf.Id, hf.FileUrl, hf.FileName)).ToList()
            )).ToList();
        }

        public static Result<List<Homework>> UpdateDueHomeworks(List<Homework> oldDueHomeworks,
            List<DueHomework> updatedDueHomeworks)
        {
            if (updatedDueHomeworks.Count != oldDueHomeworks.Count)
            {
                return new Result<List<Homework>>(ResultStatus.Invalid,
                    "The updatedDueHomeworks count is not equal to the oldDueHomeworks count");
            }

            foreach (var updatedDueHomework in updatedDueHomeworks)
            {
                var relatedOldDueHomework = oldDueHomeworks.FirstOrDefault(x => x.Id == updatedDueHomework.HomeworkId);

                if (relatedOldDueHomework is null)
                {
                    return new Result<List<Homework>>(ResultStatus.Invalid,
                        $"Couldn't find a homework with the id '{updatedDueHomework.HomeworkId}'");
                }

                foreach (var studentHomeworkToUpdate in relatedOldDueHomework.StudentHomeworks)
                {
                    var updatedStudentHomework =
                        updatedDueHomework.StudentHomeworks.FirstOrDefault(x =>
                            x.StudentId == studentHomeworkToUpdate.StudentId);

                    if (updatedStudentHomework is null)
                    {
                        return new Result<List<Homework>>(ResultStatus.Invalid,
                            $"Couldn't find a homework entry for the student with the id '{studentHomeworkToUpdate.Id}'");
                    }

                    studentHomeworkToUpdate.CompletionStatus = updatedStudentHomework.CompletionStatus;
                }
            }

            return new Result<List<Homework>>(oldDueHomeworks);
        }

        private static List<Entities.HomeworkFile> GetHomeworkFiles(List<FileUploadResult> fileUploadResults)
        {
            return fileUploadResults.Where(x => x.Successful).Select(f =>
                new Entities.HomeworkFile
                {
                    Delete = false,
                    FileName = f.FileName,
                    FileUrl = f.FileUrl!
                }).ToList();
        }
        
        private static string GetHomeworkContainerName(int teacherId)
        {
            return $"teacher-{teacherId}";
        }
    }
}