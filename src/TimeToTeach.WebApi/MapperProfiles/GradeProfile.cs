using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models.Grade;
using TimeToTeach.WebApi.Models.Dtos.Grade;
using TimeToTeach.WebApi.Models.Dtos.Performance;

namespace TimeToTeach.WebApi.MapperProfiles;

public class GradeProfile : Profile
{
    public GradeProfile()
    {
        this.CreateMap<CalculatedGradeModel, CalculatedGradeDto>();
        
        this.CreateMap<GradeSummary, GradeSummaryDto>();
        
        this.CreateMap<GradeModel, GradeDto>();

        this.CreateMap<Grade, GradeDto>()
            .ForMember(x => x.RelatedStudentId, c => c.MapFrom(p => p.StudentId))
            .ForMember(x => x.RelatedPerformanceId, c => c.MapFrom(p => p.PerformanceId));
    }
}
