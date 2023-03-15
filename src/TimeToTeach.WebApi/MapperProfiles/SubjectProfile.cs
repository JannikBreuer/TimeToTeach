using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.WebApi.Models.Dtos.Subject;

namespace TimeToTeach.WebApi.MapperProfiles;

public class SubjectProfile : Profile
{
    public SubjectProfile()
    {
        this.CreateMap<Subject, SubjectDto>();
    }
}
