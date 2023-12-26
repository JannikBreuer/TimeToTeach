using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.Core.Models;
using TimeToTeach.Core.Models.Grade;
using TimeToTeach.WebApi.Models.Dtos.Grade;

namespace TimeToTeach.WebApi.MapperProfiles;

public class GradeProfile : Profile
{
    public GradeProfile()
    {
        this.CreateMap<GradeModel, GradeDto>();

        this.CreateMap<Grade, GradeDto>()
            .ForCtorParam(ctorParamName: "RelatedStudentId", m => m.MapFrom(g => g.StudentId))
            .ForCtorParam(ctorParamName: "RelatedCourseGradeEntryId", m => m.MapFrom(g => g.CourseGradeEntryId));
    }
}
