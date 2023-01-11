using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.WebApi.Models;

namespace TimeToTeach.WebApi.MapperProfiles;

public class SubjectDtoProfile : Profile
{
    public SubjectDtoProfile()
    {
        this.CreateMap<Subject, SubjectDto>();
    }
}
