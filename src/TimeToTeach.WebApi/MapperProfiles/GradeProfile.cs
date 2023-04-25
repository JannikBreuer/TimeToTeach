using AutoMapper;
using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Models.Dtos.Grade;

namespace TimeToTeach.WebApi.MapperProfiles;

public class GradeProfile : Profile
{
    public GradeProfile()
    {
        this.CreateMap<GradeModel, GradeDto>();
    }
}
