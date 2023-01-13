using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.WebApi.Models;

namespace TimeToTeach.WebApi.MapperProfiles;

public class ClassDtoProfile : Profile
{
    public ClassDtoProfile()
    {
        this.CreateMap<Class, ClassDto>();
    }
}
