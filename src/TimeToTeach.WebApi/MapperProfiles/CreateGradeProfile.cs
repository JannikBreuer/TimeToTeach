using AutoMapper;
using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Models.Requests;

namespace TimeToTeach.WebApi.MapperProfiles;

public class CreateGradeProfile : Profile
{
    public CreateGradeProfile()
    {
        this.CreateMap<CreateGradeRequest, CreateGrade>();
    }
}
