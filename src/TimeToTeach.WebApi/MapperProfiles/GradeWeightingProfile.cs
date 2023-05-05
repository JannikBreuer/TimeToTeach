using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Models.Dtos.GradeWeighting;

namespace TimeToTeach.WebApi.MapperProfiles;

public class GradeWeightingProfile : Profile
{
    public GradeWeightingProfile()
    {
        this.CreateMap<GradeWeightingDto, GradeWeightingModel>();

        this.CreateMap<GradeWeighting, GradeWeightingDto>();
    }
}
