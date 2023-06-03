using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Requests;

public class GetCourseGradeEntryListByTypeRequest
{
    public GradeType Type { get; set; }
}
