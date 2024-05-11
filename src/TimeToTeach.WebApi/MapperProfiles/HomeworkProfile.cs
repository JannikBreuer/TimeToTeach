using AutoMapper;
using TimeToTeach.Core.Models.Homework;
using TimeToTeach.WebApi.Models.Dtos.Homework;
using File = TimeToTeach.Core.Models.DataFile.File;

namespace TimeToTeach.WebApi.MapperProfiles;

public class HomeworkProfile : Profile
{
    public HomeworkProfile()
    {
        this.CreateMap<NewPlannedHomeworkDto, NewPlannedHomework>()
            .ConstructUsing(x => new NewPlannedHomework())
            .ForMember(x => x.NewFiles, c => 
                c.MapFrom(y => y.NewFiles.Select(nf => new File(nf.FileName, nf.OpenReadStream(), nf.Length, nf.ContentType))));
        
        this.CreateMap<PlannedHomework, PlannedHomeworkDto>();

        this.CreateMap<HomeworkFile, HomeworkFileDto>();
        
        this.CreateMap<HomeworkFileDto, HomeworkFile>();

        this.CreateMap<StudentHomeworkModel, StudentHomeworkDto>();

        this.CreateMap<StudentHomeworkDto, StudentHomeworkModel>();
        
        this.CreateMap<DueHomework, DueHomeworkDto>()
            .ForMember(x => x.Files, c => c.MapFrom(f => f.HomeworkFiles));
        
        this.CreateMap<DueHomeworkDto, DueHomework>();
        
        this.CreateMap<UpdatedPlannedHomeworkDto, UpdatedPlannedHomework>()
            .ForMember(x => x.NewFiles, c => 
                c.MapFrom(y => y.NewFiles.Select(nf => new File(nf.FileName, nf.OpenReadStream(), nf.Length, nf.ContentType))));
    }
}