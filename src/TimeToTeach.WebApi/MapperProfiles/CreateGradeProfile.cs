using AutoMapper;
using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Models.Requests;
using CreateGrade = TimeToTeach.WebApi.Models.Requests.Grade.CreateGrade;

namespace TimeToTeach.WebApi.MapperProfiles;

public class CreateGradeProfile : Profile
{
    public CreateGradeProfile()
    {
        this.CreateMap<CreateGrade, Core.Models.CreateGradeModel>();
    }
}
