using AutoMapper;
using TimeToTeach.Core.Models.Homework;
using TimeToTeach.WebApi.Models.Dtos.Homework;

namespace TimeToTeach.WebApi.MapperProfiles;

public class HomeworkProfile : Profile
{
    public HomeworkProfile()
    {
        this.CreateMap<NewPlannedHomework, NewPlannedHomeworkDto>();
        
        this.CreateMap<NewPlannedHomeworkDto, NewPlannedHomework>();
        
        this.CreateMap<PlannedHomework, PlannedHomeworkDto>();

        this.CreateMap<HomeworkFile, HomeworkFileDto>();

        this.CreateMap<StudentHomeworkModel, StudentHomeworkDto>();

        this.CreateMap<StudentHomeworkDto, StudentHomeworkModel>();
        
        this.CreateMap<DueHomework, DueHomeworkDto>();
        
        this.CreateMap<DueHomeworkDto, DueHomework>();
        
        this.CreateMap<UpdatedPlannedHomeworkDto, UpdatedPlannedHomework>();
    }
}