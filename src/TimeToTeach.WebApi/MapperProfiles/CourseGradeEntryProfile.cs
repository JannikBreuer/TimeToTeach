using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.WebApi.Models.Dtos.CourseGradeEntry;

namespace TimeToTeach.WebApi.MapperProfiles;

public class CourseGradeEntryProfile : Profile
{
    public CourseGradeEntryProfile()
    {
        this.CreateMap<CourseGradeEntry, CourseGradeEntryDto>();
    }
}