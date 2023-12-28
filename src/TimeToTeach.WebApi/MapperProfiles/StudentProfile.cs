using AutoMapper;
using TimeToTeach.Core.Entities;
using TimeToTeach.WebApi.Models.Dtos.Student;

namespace TimeToTeach.WebApi.MapperProfiles;

public class StudentProfile : Profile
{
    public StudentProfile()
    {
        this.CreateMap<Student, StudentDto>();

        this.CreateMap<Student, StudentWithClassNamesDto>()
            .ForMember(x => x.Classes, o => o.MapFrom(x => x.Classes.Select(y => y.Name)));

        this.CreateMap<Core.Models.CourseBook.StudentAttendance, StudentAttendanceDto>();
        
        this.CreateMap<StudentAttendanceDto, Core.Models.CourseBook.StudentAttendance>();
    }
}
