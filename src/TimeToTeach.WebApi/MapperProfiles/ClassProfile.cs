using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.WebApi.Models.Dtos.Class;

namespace TimeToTeach.WebApi.MapperProfiles;

public class ClassProfile : Profile
{
    public ClassProfile()
    {
        this.CreateMap<Class, ClassDto>();
        this.CreateMap<Class, ClassWithStudentsAndWeightsDto>();
        this.CreateMap<Class, ClassGeneralInfoDto>();
    }
}
