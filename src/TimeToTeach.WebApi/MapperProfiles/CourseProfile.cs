using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.WebApi.Models.Dtos.Course;

namespace TimeToTeach.WebApi.MapperProfiles;

public class CourseProfile : Profile
{
    public CourseProfile()
    {
        this.CreateMap<Course, CourseDto>();
    }
}
