using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.WebApi.Models;

namespace TimeToTeach.WebApi.MapperProfiles;

public class ClassOverviewDtoProfile : Profile
{
    public ClassOverviewDtoProfile()
    {
        this.CreateMap<Class, ClassOverviewDto>();
    }
}
