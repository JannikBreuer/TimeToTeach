using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.WebApi.Models;

namespace TimeToTeach.WebApi.MapperProfiles;

public class SubjectWithClassesDtoProfile : Profile
{
    public SubjectWithClassesDtoProfile()
    {
        this.CreateMap<Subject, SubjectWithClassesDto>();
    }
}
