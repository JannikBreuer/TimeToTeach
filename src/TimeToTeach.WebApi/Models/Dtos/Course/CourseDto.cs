using TimeToTeach.WebApi.Models.Dtos.Class;
using TimeToTeach.WebApi.Models.Dtos.Subject;

namespace TimeToTeach.WebApi.Models.Dtos.Course;

public record CourseDto(int Id, DateTime CreatedAt, ClassGeneralInfoDto Class, SubjectDto Subject);
