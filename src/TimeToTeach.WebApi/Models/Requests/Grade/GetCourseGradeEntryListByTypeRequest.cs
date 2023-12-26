using TimeToTeach.Core.Models;

namespace TimeToTeach.WebApi.Models.Requests.Grade;

public class GetCourseGradeEntryListByTypeRequest
{
    public GradeType Type { get; set; }
}
