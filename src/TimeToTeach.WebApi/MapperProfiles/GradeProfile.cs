using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Models.Dtos.Grade;

namespace TimeToTeach.WebApi.MapperProfiles;

public class GradeProfile : Profile
{
    public GradeProfile()
    {
        this.CreateMap<GradeModel, GradeDto>();
        
        this.CreateMap<Grade, GradeDto>()
            .ForMember(x => x.RelatedStudentId, o => o.MapFrom(c => c.StudentId))
            .ForMember(x => x.RelatedCourseGradeEntryId, o => o.MapFrom(c => c.CourseGradeEntryId));
    }
}
