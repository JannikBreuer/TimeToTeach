using AutoMapper;
using TimeToTeach.Core.Models.CourseBook;
using TimeToTeach.Core.Models.Homework;
using TimeToTeach.WebApi.Models.Dtos.Homework;

namespace TimeToTeach.WebApi.MapperProfiles;

public class HomeworkProfile : Profile
{
    public HomeworkProfile()
    {
        this.CreateMap<NewPlannedHomework, NewPlannedHomeworkDto>();
        
        this.CreateMap<PlannedHomework, PlannedHomeworkDto>();

        this.CreateMap<DueHomework, DueHomeworkDto>();

        this.CreateMap<StudentHomeworkModel, StudentHomeworkDto>();
        
        this.CreateMap<NewPlannedHomeworkDto, NewPlannedHomework>();
        
        this.CreateMap<PlannedHomeworkDto, PlannedHomework>();

        this.CreateMap<DueHomeworkDto, DueHomework>();

        this.CreateMap<StudentHomeworkDto, StudentHomeworkModel>();
    }
}