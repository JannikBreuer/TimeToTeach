namespace TimeToTeach.WebApi.Models.Requests.Subject;

public record CreateMultipleCoursesForOneSubjectRequest(Guid SubjectId, List<Guid> ClassIds);