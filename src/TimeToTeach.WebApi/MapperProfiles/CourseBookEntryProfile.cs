using AutoMapper;
using TimeToTeach.Core.Models.CourseBook;
using TimeToTeach.WebApi.Models.Dtos.CourseBook;

namespace TimeToTeach.WebApi.MapperProfiles;

public class CourseBookEntryProfile : Profile
{
    public CourseBookEntryProfile()
    {
        this.CreateMap<CourseBookEntryModel, CourseBookEntryDto>();
        
        this.CreateMap<CourseBookEntryInfo, CourseBookEntryInfoDto>();
    }
}