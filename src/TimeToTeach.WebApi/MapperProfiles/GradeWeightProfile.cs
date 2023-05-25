using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Models.Dtos.GradeWeight;

namespace TimeToTeach.WebApi.MapperProfiles;

public class GradeWeightProfile : Profile
{
    public GradeWeightProfile()
    {
        this.CreateMap<GradeWeightDto, GradeWeightModel>();

        this.CreateMap<GradeWeight, GradeWeightDto>();
    }
}
