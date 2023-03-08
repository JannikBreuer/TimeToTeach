using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.WebApi.Models;

namespace TimeToTeach.WebApi.MapperProfiles;

public class StudentDtoProfile : Profile
{
    public StudentDtoProfile()
    {
        this.CreateMap<Student, StudentDto>()
            .ForMember(x => x.Classes, o => o.MapFrom(x => x.Classes.Select(y => y.Name)));
    }
}
