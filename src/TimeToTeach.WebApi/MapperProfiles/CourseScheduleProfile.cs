using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.WebApi.Models.Dtos.Course;

namespace TimeToTeach.WebApi.MapperProfiles
{
    public class CourseScheduleProfile : Profile
    {
        public CourseScheduleProfile()
        {
            this.CreateMap<CourseSchedule, CourseScheduleDto>()
                .ForMember(x => x.ScheduleEntries, c => c.Ignore());
        }
    }
}
