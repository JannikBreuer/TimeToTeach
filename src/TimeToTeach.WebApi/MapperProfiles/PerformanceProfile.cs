using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.WebApi.Models.Dtos.Performance;

namespace TimeToTeach.WebApi.MapperProfiles;

public class PerformanceProfile : Profile
{
    public PerformanceProfile()
    {
        this.CreateMap<Performance, PerformanceDto>();
    }
}