using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.WebApi.Models.Dtos.Subject;

namespace TimeToTeach.WebApi.MapperProfiles;

public class SubjectWithClassesProfile : Profile
{
    public SubjectWithClassesProfile()
    {
        this.CreateMap<Subject, SubjectWithClassesDto>();
    }
}
