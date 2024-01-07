using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using TimeToTeach.Core.Interfaces.Services;
using TimeToTeach.WebApi.ModelBinder;
using TimeToTeach.WebApi.Models.Dtos.Homework;

namespace TimeToTeach.WebApi.Controllers
{
    [Route("api/courses/{courseId}/homeworks")]
    public class HomeworkController(IHomeworkService homeworkService, IMapper mapper) : ApiControllerBase
    {
        public IMapper Mapper { get; } = mapper;
        private readonly IHomeworkService homeworkService = homeworkService;

        [HttpGet("duehomeworks")]
        public async Task<ActionResult> GetDueHomeworks([ModelBinder(typeof(ShortIdModelBinder))] int courseId, int hour, DateOnly date)
        {
            var dueHomeworks = await homeworkService.GetDueHomeworksAsync(courseId, date, hour, true);
            
            return this.Ok(this.Mapper.Map<List<DueHomeworkDto>>(dueHomeworks));
        }

        [HttpGet("students/{studentId}/homeworkstatistic")]
        public async Task<ActionResult> GetHomeworkStatistic([ModelBinder(typeof(ShortIdModelBinder))] int courseId, [ModelBinder(typeof(ShortIdModelBinder))] int studentId, [FromQuery] DateOnly from, [FromQuery] DateOnly to)
        {
            var result = await this.homeworkService.GetHomeworkStatisticAsync(this.TeacherUser.Id, studentId, courseId, from, to);

            return this.GetActionResultFromResult(result);
        }
    }
}
