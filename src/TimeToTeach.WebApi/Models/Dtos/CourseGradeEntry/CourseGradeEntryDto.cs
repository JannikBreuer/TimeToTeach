using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Models.Dtos.Grade;

namespace TimeToTeach.WebApi.Models.Dtos.CourseGradeEntry;

public record CourseGradeEntryDto(string DisplayName, DateOnly CreateAtFilterDate, GradeType Type, Guid Id, IList<GradeDto> Grades);