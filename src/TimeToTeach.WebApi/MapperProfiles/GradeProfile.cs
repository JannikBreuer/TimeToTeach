using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.WebApi.Models.Dtos.Grade;

namespace TimeToTeach.WebApi.MapperProfiles;

public class GradeProfile : Profile
{
    public GradeProfile()
    {
        this.CreateMap<Grade, GradeDto>()
            .ForMember(x => x.RelatedStudentId, o => o.MapFrom(y => y.StudentId));
    }
}
