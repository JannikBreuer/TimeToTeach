using TimeToTeach.Core.Models;
using TimeToTeach.WebApi.Models.Dtos.Grade;

namespace TimeToTeach.WebApi.Models.Dtos.CourseGradeEntry;

public class CourseGradeEntryDto
{
    public IList<GradeDto> Grades { get; set; }
    
    public string DisplayName { get; set; }
    
    public DateTime CreatedAt { get; set;  }
    
    public GradeType Type { get; set; }
    
    public Guid Id { get; set; }
}