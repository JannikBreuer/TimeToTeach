using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.WebApi.Models.Dtos.Course;

namespace TimeToTeach.WebApi.MapperProfiles;

public class CourseScheduleEntryProfile : Profile
{
    public CourseScheduleEntryProfile()
    {
        this.CreateMap<CourseScheduleEntry, CourseScheduleEntryDto>();
    }
}
